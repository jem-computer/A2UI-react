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
export type { A2UIContextValue, ComponentRegistryContextValue } from './core/contexts.js';
export { useSurface, useSurfaceIds } from './core/useA2UIStore.js';
export { useAction } from './hooks/useAction.js';
// Data binding hooks
export {
  useDataBinding,
  useResolvedBoolean,
  useResolvedNumber,
  useResolvedString,
} from './hooks/useDataBinding.js';
export {
  useBooleanTwoWayBinding,
  useNumberTwoWayBinding,
  useStringArrayTwoWayBinding,
  useTwoWayBinding,
} from './hooks/useTwoWayBinding.js';
export type { ComponentRendererProps } from './renderer/ComponentRenderer.js';
// Renderer exports
export { ComponentRenderer } from './renderer/ComponentRenderer.js';
export type { SurfaceProps } from './renderer/Surface.js';
export { Surface } from './renderer/Surface.js';
