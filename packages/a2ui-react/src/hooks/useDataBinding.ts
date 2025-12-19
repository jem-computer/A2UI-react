/**
 * Data binding hooks for A2UI components.
 *
 * These hooks resolve *OrPath values (StringOrPath, NumberOrPath, etc.)
 * by either returning the literal value or fetching from the data model.
 *
 * Uses Zustand store to subscribe to data changes.
 */

import type { BooleanOrPath, NumberOrPath, StringOrPath } from '@a2ui/core';
import { isPathBinding, useA2UIStore as useStore } from '@a2ui/core';
import { useContext } from 'react';
import { A2UIContext } from '../core/contexts.js';

/**
 * Generic hook for resolving data-bound values.
 *
 * @param value - Literal value or path binding
 * @param dataContextPath - Current data context path
 * @returns Resolved value
 */
export function useDataBinding<T = any>(
  value: T | { path: string },
  dataContextPath: string = '/',
): T {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error('useDataBinding must be used within A2UIProvider');
  }

  const { surfaceId } = context;

  // If it's a literal value, return it directly
  if (!isPathBinding(value)) {
    return value as T;
  }

  // Use Zustand selector to subscribe to this specific data path
  return useStore((state) => state.getData(surfaceId, value.path, dataContextPath)) as T;
}

/**
 * Hook for resolving StringOrPath values.
 *
 * @param value - String or path binding
 * @param dataContextPath - Current data context
 * @returns Resolved string value
 */
export function useResolvedString(value: StringOrPath, dataContextPath: string = '/'): string {
  const resolved = useDataBinding(value, dataContextPath);
  return resolved?.toString() ?? '';
}

/**
 * Hook for resolving NumberOrPath values.
 *
 * @param value - Number or path binding
 * @param dataContextPath - Current data context
 * @returns Resolved number value
 */
export function useResolvedNumber(value: NumberOrPath, dataContextPath: string = '/'): number {
  const resolved = useDataBinding(value, dataContextPath);
  if (typeof resolved === 'number') return resolved;
  const parsed = parseFloat(resolved);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Hook for resolving BooleanOrPath values.
 *
 * @param value - Boolean or path binding
 * @param dataContextPath - Current data context
 * @returns Resolved boolean value
 */
export function useResolvedBoolean(value: BooleanOrPath, dataContextPath: string = '/'): boolean {
  const resolved = useDataBinding(value, dataContextPath);
  return Boolean(resolved);
}
