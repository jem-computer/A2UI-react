/**
 * Hooks for subscribing to the A2UI external store.
 *
 * Uses React's useSyncExternalStore for optimal performance and SSR support.
 */

import { useSyncExternalStore, useCallback } from 'react';
import type { MessageProcessor, Surface } from '@a2ui/core';

/**
 * Hook to subscribe to all surfaces in the message processor.
 *
 * @param processor - MessageProcessor instance
 * @returns ReadonlyMap of all surfaces
 */
export function useA2UIStore(
  processor: MessageProcessor,
): ReadonlyMap<string, Surface> {
  const subscribe = useCallback(
    (callback: () => void) => processor.subscribe(callback),
    [processor],
  );

  const getSnapshot = useCallback(() => processor.getSnapshot(), [processor]);

  // For SSR, return empty map (surfaces are client-side only)
  const getServerSnapshot = useCallback(() => new Map<string, Surface>(), []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Hook to subscribe to a specific surface.
 *
 * @param processor - MessageProcessor instance
 * @param surfaceId - Surface ID to subscribe to
 * @returns Surface or undefined
 */
export function useSurface(
  processor: MessageProcessor,
  surfaceId: string,
): Surface | undefined {
  const surfaces = useA2UIStore(processor);
  return surfaces.get(surfaceId);
}
