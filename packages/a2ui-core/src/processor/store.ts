/**
 * A2UI Zustand Store - Manages surfaces and processes A2UI protocol messages.
 */

import { create } from 'zustand';
import type { Component } from '../schemas/components.js';
import type { ServerMessage } from '../schemas/messages.js';
import { ComponentTree, type ResolvedComponent } from './ComponentTree.js';
import { PathResolver } from './PathResolver.js';
import { getData, setData, removeData } from './dataHelpers.js';

const resolver = new PathResolver();

export interface Surface {
  surfaceId: string;
  catalogId: string;
  components: Map<string, Component>;
  data: any;
  componentTree: ComponentTree | null;
}

interface A2UIStore {
  surfaces: Map<string, Surface>;

  // Message processing
  processMessage: (message: ServerMessage) => void;
  processMessages: (messages: ServerMessage[]) => void;

  // Surface management
  getSurface: (surfaceId: string) => Surface | undefined;
  getSurfaceIds: () => string[];

  // Data access (for React components)
  getData: (surfaceId: string, path: string, dataContextPath: string) => any;
  setData: (surfaceId: string, path: string, dataContextPath: string, value: any) => void;

  // Component tree access
  getComponentTree: (surfaceId: string) => ResolvedComponent | null;

  // Utility
  clear: () => void;
}

export const useA2UIStore = create<A2UIStore>((set, get) => ({
  surfaces: new Map(),

  processMessage: (message: ServerMessage) => {
    const state = get();

    if ('createSurface' in message) {
      handleCreateSurface(state, message.createSurface);
    } else if ('updateComponents' in message) {
      handleUpdateComponents(state, message.updateComponents);
    } else if ('updateDataModel' in message) {
      handleUpdateDataModel(state, message.updateDataModel);
    } else if ('deleteSurface' in message) {
      handleDeleteSurface(state, message.deleteSurface);
    }

    // Trigger re-render with new Map reference
    set({ surfaces: new Map(state.surfaces) });
  },

  processMessages: (messages: ServerMessage[]) => {
    const state = get();

    for (const message of messages) {
      if ('createSurface' in message) {
        handleCreateSurface(state, message.createSurface);
      } else if ('updateComponents' in message) {
        handleUpdateComponents(state, message.updateComponents);
      } else if ('updateDataModel' in message) {
        handleUpdateDataModel(state, message.updateDataModel);
      } else if ('deleteSurface' in message) {
        handleDeleteSurface(state, message.deleteSurface);
      }
    }

    // Trigger re-render once after all messages
    set({ surfaces: new Map(state.surfaces) });
  },

  getSurface: (surfaceId: string) => {
    return get().surfaces.get(surfaceId);
  },

  getSurfaceIds: () => {
    return Array.from(get().surfaces.keys());
  },

  getData: (surfaceId: string, path: string, dataContextPath: string) => {
    const surface = get().surfaces.get(surfaceId);
    if (!surface) return null;

    const resolvedPath = resolver.resolve(path, dataContextPath);
    return getData(surface.data, resolvedPath);
  },

  setData: (surfaceId: string, path: string, dataContextPath: string, value: any) => {
    const state = get();
    const surface = state.surfaces.get(surfaceId);
    if (!surface) return;

    const resolvedPath = resolver.resolve(path, dataContextPath);
    const newData = setData(surface.data, resolvedPath, value);

    // Update surface with new data
    const updatedSurface: Surface = {
      ...surface,
      data: newData,
      componentTree: rebuildComponentTree(surface.components, newData),
    };

    state.surfaces.set(surfaceId, updatedSurface);
    set({ surfaces: new Map(state.surfaces) });
  },

  getComponentTree: (surfaceId: string) => {
    const surface = get().surfaces.get(surfaceId);
    return surface?.componentTree?.root || null;
  },

  clear: () => {
    set({ surfaces: new Map() });
  },
}));

// ===== Message Handlers =====

function handleCreateSurface(
  state: A2UIStore,
  payload: { surfaceId: string; catalogId: string }
): void {
  const surface: Surface = {
    surfaceId: payload.surfaceId,
    catalogId: payload.catalogId,
    components: new Map(),
    data: {},
    componentTree: null,
  };

  state.surfaces.set(payload.surfaceId, surface);
}

function handleUpdateComponents(
  state: A2UIStore,
  payload: { surfaceId: string; components: Component[] }
): void {
  const surface = state.surfaces.get(payload.surfaceId);
  if (!surface) {
    console.warn(`Surface ${payload.surfaceId} not found`);
    return;
  }

  // Add/update components in flat map
  for (const component of payload.components) {
    surface.components.set(component.id, component);
  }

  // Rebuild component tree
  surface.componentTree = rebuildComponentTree(surface.components, surface.data);
}

function handleUpdateDataModel(
  state: A2UIStore,
  payload: {
    surfaceId: string;
    path?: string;
    op?: 'add' | 'replace' | 'remove';
    value?: any;
  }
): void {
  const surface = state.surfaces.get(payload.surfaceId);
  if (!surface) {
    console.warn(`Surface ${payload.surfaceId} not found`);
    return;
  }

  const path = payload.path || '/';
  const op = payload.op || 'replace';

  if (op === 'remove') {
    surface.data = removeData(surface.data, path);
  } else {
    surface.data = setData(surface.data, path, payload.value);
  }

  // Rebuild tree to reflect data changes
  surface.componentTree = rebuildComponentTree(surface.components, surface.data);
}

function handleDeleteSurface(state: A2UIStore, payload: { surfaceId: string }): void {
  state.surfaces.delete(payload.surfaceId);
}

// ===== Component Tree Building =====

function rebuildComponentTree(
  components: Map<string, Component>,
  data: any
): ComponentTree | null {
  // Only build tree if root component exists
  if (!components.has('root')) {
    return null;
  }

  // Create a simple data accessor for ComponentTree
  const dataAccessor = {
    get: (path: string) => getData(data, path),
  };

  return new ComponentTree(components, dataAccessor as any, resolver);
}
