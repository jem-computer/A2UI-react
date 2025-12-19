/**
 * ComponentTree - Builds resolved component tree from flat component list.
 *
 * The A2UI protocol defines components as a flat list (adjacency list model).
 * ComponentTree recursively builds a tree structure with resolved data bindings,
 * handling templates for dynamic list rendering.
 */

import type { ChildrenTemplate } from '../schemas/common.js';
import { isChildrenTemplate } from '../schemas/common.js';
import type { Component } from '../schemas/components.js';
import { PathResolver } from './PathResolver.js';

/**
 * Simple data accessor interface for ComponentTree.
 */
export interface DataAccessor {
  get(path: string): any;
}

/**
 * Resolved component with data context and resolved properties.
 * This is the structure passed to React components for rendering.
 */
export interface ResolvedComponent {
  id: string;
  type: string;
  weight?: number;
  dataContextPath: string;
  properties: Record<string, any>;
}

export class ComponentTree {
  root: ResolvedComponent | null = null;

  constructor(
    private componentMap: Map<string, Component>,
    private dataAccessor: DataAccessor,
    private resolver: PathResolver,
  ) {
    // Build tree starting from root component
    this.root = this.buildNode('root', '/');
  }

  /**
   * Recursively builds a component node and its children.
   *
   * @param componentId - ID of component to build
   * @param dataContextPath - Current data context path
   * @param visitedSuffix - Suffix for handling template instantiation (prevents ID collisions)
   * @returns Resolved component or null if component not found
   */
  private buildNode(
    componentId: string,
    dataContextPath: string,
    visitedSuffix: string = '',
  ): ResolvedComponent | null {
    const component = this.componentMap.get(componentId);
    if (!component) return null;

    const resolved: ResolvedComponent = {
      id: component.id + visitedSuffix,
      type: component.component,
      weight: component.weight,
      dataContextPath,
      properties: {},
    };

    // Resolve each property
    for (const [key, value] of Object.entries(component)) {
      if (key === 'id' || key === 'component' || key === 'weight') continue;

      resolved.properties[key] = this.resolveProperty(key, value, dataContextPath, visitedSuffix);
    }

    return resolved;
  }

  /**
   * Resolves a component property value.
   *
   * Handles:
   * - Single child references (string ID)
   * - Array of child IDs
   * - Template-based children (generates children from data array)
   * - All other values (pass through)
   *
   * @param key - Property name
   * @param value - Property value
   * @param dataContextPath - Current data context
   * @param visitedSuffix - Template instantiation suffix
   * @returns Resolved property value
   */
  private resolveProperty(
    key: string,
    value: any,
    dataContextPath: string,
    visitedSuffix: string,
  ): any {
    // Handle children template (dynamic list generation)
    if (key === 'children' && isChildrenTemplate(value)) {
      return this.resolveTemplate(value, dataContextPath, visitedSuffix);
    }

    // Handle array of child IDs
    if (Array.isArray(value)) {
      // Check if it's an array of component IDs (children)
      if (value.every((v) => typeof v === 'string')) {
        return value
          .map((childId) => this.buildNode(childId, dataContextPath, visitedSuffix))
          .filter((node): node is ResolvedComponent => node !== null);
      }
      // Other arrays (e.g., tabItems) - recursively resolve each item
      return value.map((item) => {
        if (typeof item === 'object' && item !== null) {
          const resolvedItem: any = {};
          for (const [k, v] of Object.entries(item)) {
            resolvedItem[k] = this.resolveProperty(k, v, dataContextPath, visitedSuffix);
          }
          return resolvedItem;
        }
        return item;
      });
    }

    // Handle single child ID
    if (typeof value === 'string' && this.componentMap.has(value)) {
      return this.buildNode(value, dataContextPath, visitedSuffix);
    }

    // Pass through all other values (literals, path bindings, etc.)
    // These will be resolved at render time by React components
    return value;
  }

  /**
   * Resolves a children template by generating child components from data array.
   *
   * @param template - Children template definition
   * @param dataContextPath - Current data context
   * @param visitedSuffix - Parent's visited suffix
   * @returns Array of resolved components
   *
   * @example
   * // Template: { componentId: "user-card", path: "users" }
   * // Data: { users: [{ name: "Alice" }, { name: "Bob" }] }
   * // Result: [
   * //   { id: "user-card:0", dataContextPath: "/users/0", ... },
   * //   { id: "user-card:1", dataContextPath: "/users/1", ... }
   * // ]
   */
  private resolveTemplate(
    template: ChildrenTemplate,
    dataContextPath: string,
    visitedSuffix: string,
  ): ResolvedComponent[] {
    // Resolve template path against current data context
    const resolvedPath = this.resolver.resolve(template.path, dataContextPath);

    // Get data array from data store
    const data = this.dataAccessor.get(resolvedPath);

    if (!Array.isArray(data)) {
      // If data is not an array (or doesn't exist), return empty array
      return [];
    }

    // Generate a child component for each item in the data array
    return data
      .map((_, index) => {
        const childDataContextPath = `${resolvedPath}/${index}`;
        const newSuffix = `:${index}${visitedSuffix}`;

        return this.buildNode(template.componentId, childDataContextPath, newSuffix);
      })
      .filter((node): node is ResolvedComponent => node !== null);
  }

  /**
   * Finds a component by ID in the tree (depth-first search).
   *
   * @param id - Component ID to find
   * @param node - Node to start search from (defaults to root)
   * @returns Resolved component or null if not found
   */
  findById(id: string, node: ResolvedComponent | null = this.root): ResolvedComponent | null {
    if (!node) return null;
    if (node.id === id) return node;

    // Search in all array properties that contain ResolvedComponents
    for (const value of Object.values(node.properties)) {
      if (Array.isArray(value)) {
        for (const item of value) {
          if (item && typeof item === 'object' && 'id' in item) {
            const found = this.findById(id, item as ResolvedComponent);
            if (found) return found;
          }
        }
      } else if (value && typeof value === 'object' && 'id' in value) {
        const found = this.findById(id, value as ResolvedComponent);
        if (found) return found;
      }
    }

    return null;
  }
}
