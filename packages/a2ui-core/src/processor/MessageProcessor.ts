/**
 * MessageProcessor - Core external store for A2UI protocol.
 *
 * Implements the external store pattern for React's useSyncExternalStore.
 * Processes all four A2UI message types:
 * - createSurface: Initialize a new surface
 * - updateComponents: Add/update components in a surface
 * - updateDataModel: Update data at a path
 * - deleteSurface: Remove a surface
 *
 * The processor maintains a map of surfaces, each with:
 * - Component registry (flat list)
 * - Data model (DataStore)
 * - Component tree (built from components + data)
 */

import type { Component } from '../schemas/components.js';
import type { ServerMessage } from '../schemas/messages.js';
import { ComponentTree, type ResolvedComponent } from './ComponentTree.js';
import { DataStore } from './DataStore.js';
import { PathResolver } from './PathResolver.js';

export type SubscriptionCallback = () => void;

export interface Surface {
  surfaceId: string;
  catalogId: string;
  components: Map<string, Component>;
  dataStore: DataStore;
  componentTree: ComponentTree | null;
}

export class MessageProcessor {
  private surfaces = new Map<string, Surface>();
  private subscriptions = new Set<SubscriptionCallback>();
  private resolver = new PathResolver();
  private cachedSnapshot: ReadonlyMap<string, Surface> = new Map();

  // ===== External Store Interface =====

  /**
   * Subscribes to changes in the processor state.
   * Required by React's useSyncExternalStore.
   *
   * @param callback - Function to call when state changes
   * @returns Unsubscribe function
   */
  subscribe(callback: SubscriptionCallback): () => void {
    this.subscriptions.add(callback);
    return () => this.subscriptions.delete(callback);
  }

  /**
   * Gets a snapshot of the current state.
   * Required by React's useSyncExternalStore.
   *
   * @returns Readonly map of all surfaces (cached, updated on state changes)
   */
  getSnapshot(): ReadonlyMap<string, Surface> {
    return this.cachedSnapshot;
  }

  /**
   * Gets a specific surface by ID.
   *
   * @param surfaceId - Surface ID
   * @returns Surface or undefined
   */
  getSurface(surfaceId: string): Surface | undefined {
    return this.surfaces.get(surfaceId);
  }

  // ===== Message Processing =====

  /**
   * Processes a single A2UI message.
   * Delegates to specific handlers based on message type.
   *
   * @param message - Server-to-client message
   */
  processMessage(message: ServerMessage): void {
    if ('createSurface' in message) {
      this.handleCreateSurface(message.createSurface);
    } else if ('updateComponents' in message) {
      this.handleUpdateComponents(message.updateComponents);
    } else if ('updateDataModel' in message) {
      this.handleUpdateDataModel(message.updateDataModel);
    } else if ('deleteSurface' in message) {
      this.handleDeleteSurface(message.deleteSurface);
    }

    // Notify all subscribers after processing
    this.notifySubscribers();
  }

  /**
   * Processes multiple messages in sequence.
   *
   * @param messages - Array of messages to process
   */
  processMessages(messages: ServerMessage[]): void {
    for (const message of messages) {
      // Process without notifying
      if ('createSurface' in message) {
        this.handleCreateSurface(message.createSurface);
      } else if ('updateComponents' in message) {
        this.handleUpdateComponents(message.updateComponents);
      } else if ('updateDataModel' in message) {
        this.handleUpdateDataModel(message.updateDataModel);
      } else if ('deleteSurface' in message) {
        this.handleDeleteSurface(message.deleteSurface);
      }
    }

    // Notify once after all messages processed
    this.notifySubscribers();
  }

  // ===== Message Handlers =====

  private handleCreateSurface(payload: { surfaceId: string; catalogId: string }): void {
    const surface: Surface = {
      surfaceId: payload.surfaceId,
      catalogId: payload.catalogId,
      components: new Map(),
      dataStore: new DataStore(),
      componentTree: null,
    };

    this.surfaces.set(payload.surfaceId, surface);
  }

  private handleUpdateComponents(payload: { surfaceId: string; components: Component[] }): void {
    const surface = this.surfaces.get(payload.surfaceId);
    if (!surface) {
      console.warn(`Surface ${payload.surfaceId} not found`);
      return;
    }

    // Add/update components in flat map
    for (const component of payload.components) {
      surface.components.set(component.id, component);
    }

    // Rebuild component tree
    this.rebuildComponentTree(surface);
  }

  private handleUpdateDataModel(payload: {
    surfaceId: string;
    path?: string;
    op?: 'add' | 'replace' | 'remove';
    value?: any;
  }): void {
    const surface = this.surfaces.get(payload.surfaceId);
    if (!surface) {
      console.warn(`Surface ${payload.surfaceId} not found`);
      return;
    }

    const path = payload.path || '/';
    const op = payload.op || 'replace';

    if (op === 'remove') {
      surface.dataStore.remove(path);
    } else {
      // Both 'add' and 'replace' use set
      surface.dataStore.set(path, payload.value);
    }

    // Rebuild tree to reflect data changes (especially for templates)
    this.rebuildComponentTree(surface);
  }

  private handleDeleteSurface(payload: { surfaceId: string }): void {
    this.surfaces.delete(payload.surfaceId);
  }

  // ===== Component Tree Building =====

  private rebuildComponentTree(surface: Surface): void {
    // Only build tree if root component exists
    if (!surface.components.has('root')) {
      surface.componentTree = null;
      return;
    }

    surface.componentTree = new ComponentTree(surface.components, surface.dataStore, this.resolver);
  }

  // ===== Data Access (for React components) =====

  /**
   * Gets data from a surface's data model.
   * Used by React components via useDataBinding hook.
   *
   * @param surfaceId - Surface ID
   * @param path - Data path (can be relative or absolute)
   * @param dataContextPath - Current component's data context
   * @returns Value at path, or null
   */
  getData(surfaceId: string, path: string, dataContextPath: string): any {
    const surface = this.surfaces.get(surfaceId);
    if (!surface) return null;

    const resolvedPath = this.resolver.resolve(path, dataContextPath);
    return surface.dataStore.get(resolvedPath);
  }

  /**
   * Sets data in a surface's data model.
   * Used by React components for two-way binding (e.g., TextField).
   *
   * @param surfaceId - Surface ID
   * @param path - Data path (can be relative or absolute)
   * @param dataContextPath - Current component's data context
   * @param value - Value to set
   */
  setData(surfaceId: string, path: string, dataContextPath: string, value: any): void {
    const surface = this.surfaces.get(surfaceId);
    if (!surface) return;

    const resolvedPath = this.resolver.resolve(path, dataContextPath);
    surface.dataStore.set(resolvedPath, value);

    // Rebuild tree and notify
    this.rebuildComponentTree(surface);
    this.notifySubscribers();
  }

  // ===== Notification =====

  private notifySubscribers(): void {
    // Create a new snapshot reference so React detects the change
    this.cachedSnapshot = new Map(this.surfaces);
    this.subscriptions.forEach((callback) => callback());
  }

  // ===== Utility Methods =====

  /**
   * Gets all surface IDs.
   */
  getSurfaceIds(): string[] {
    return Array.from(this.surfaces.keys());
  }

  /**
   * Clears all surfaces.
   * Useful for testing or resetting state.
   */
  clear(): void {
    this.surfaces.clear();
    this.notifySubscribers();
  }

  /**
   * Gets the component tree for a surface.
   *
   * @param surfaceId - Surface ID
   * @returns Component tree root or null
   */
  getComponentTree(surfaceId: string): ResolvedComponent | null {
    const surface = this.surfaces.get(surfaceId);
    return surface?.componentTree?.root || null;
  }
}
