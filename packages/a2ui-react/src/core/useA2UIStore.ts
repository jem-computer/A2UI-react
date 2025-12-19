/**
 * Hooks for subscribing to the A2UI Zustand store.
 */

import { useA2UIStore as useStore, type Surface } from '@a2ui/core';

/**
 * Hook to subscribe to a specific surface.
 *
 * @param surfaceId - Surface ID to subscribe to
 * @returns Surface or undefined
 */
export function useSurface(surfaceId: string): Surface | undefined {
  return useStore((state) => state.surfaces.get(surfaceId));
}

/**
 * Hook to get all surface IDs.
 *
 * @returns Array of surface IDs
 */
export function useSurfaceIds(): string[] {
  return useStore((state) => Array.from(state.surfaces.keys()));
}
