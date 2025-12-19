/**
 * Surface - Top-level surface renderer.
 *
 * Subscribes to a surface in the message processor and renders its
 * component tree when available.
 */

import React from 'react';
import { useA2UI } from '../core/A2UIProvider.js';
import { A2UIContext } from '../core/contexts.js';
import { useSurface } from '../core/useA2UIStore.js';
import { ComponentRenderer } from './ComponentRenderer.js';

export interface SurfaceProps {
  surfaceId: string;
  fallback?: React.ReactNode;
}

export function Surface({ surfaceId, fallback = null }: SurfaceProps) {
  const context = useA2UI();
  const { processor } = context;

  // Subscribe to this specific surface
  const surface = useSurface(processor, surfaceId);

  // If surface doesn't exist or has no component tree, show fallback
  if (!surface || !surface.componentTree || !surface.componentTree.root) {
    return <>{fallback}</>;
  }

  // Create surface-specific context
  const surfaceContext = {
    ...context,
    surfaceId,
    dataContextPath: '/',
  };

  return (
    <A2UIContext.Provider value={surfaceContext}>
      <ComponentRenderer component={surface.componentTree.root} />
    </A2UIContext.Provider>
  );
}
