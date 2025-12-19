/**
 * @a2ui/react
 *
 * React integration layer for A2UI v0.9 protocol.
 *
 * This package provides:
 * - A2UIProvider - Main provider component
 * - Data binding hooks (useDataBinding, useTwoWayBinding, etc.)
 * - Action handling hook (useAction)
 * - Component rendering utilities (Surface, ComponentRenderer)
 */

// Core exports
export { A2UIProvider, useA2UI, useComponentRegistry } from './core/A2UIProvider.js';
export { useA2UIStore, useSurface } from './core/useA2UIStore.js';
export type { A2UIContextValue, ComponentRegistryContextValue } from './core/contexts.js';

// Data binding hooks
export {
  useDataBinding,
  useResolvedString,
  useResolvedNumber,
  useResolvedBoolean,
} from './hooks/useDataBinding.js';

export {
  useTwoWayBinding,
  useNumberTwoWayBinding,
  useBooleanTwoWayBinding,
  useStringArrayTwoWayBinding,
} from './hooks/useTwoWayBinding.js';

export { useAction } from './hooks/useAction.js';

// Renderer exports
export { ComponentRenderer } from './renderer/ComponentRenderer.js';
export { Surface } from './renderer/Surface.js';
export type { ComponentRendererProps } from './renderer/ComponentRenderer.js';
export type { SurfaceProps } from './renderer/Surface.js';
