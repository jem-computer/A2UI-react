/**
 * Data binding hooks for A2UI components.
 *
 * These hooks resolve *OrPath values (StringOrPath, NumberOrPath, etc.)
 * by either returning the literal value or fetching from the data model.
 *
 * Uses useSyncExternalStore to subscribe to data changes.
 */

import { useContext, useCallback, useSyncExternalStore } from 'react';
import { A2UIContext } from '../core/contexts.js';
import type { StringOrPath, NumberOrPath, BooleanOrPath } from '@a2ui/core';
import { isPathBinding } from '@a2ui/core';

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

  const { processor, surfaceId } = context;

  // If it's a literal value, return it directly
  if (!isPathBinding(value)) {
    return value as T;
  }

  // Subscribe to changes in this specific path
  const subscribe = useCallback(
    (callback: () => void) => {
      return processor.subscribe(callback);
    },
    [processor],
  );

  const getSnapshot = useCallback(() => {
    return processor.getData(surfaceId, value.path, dataContextPath);
  }, [processor, surfaceId, value.path, dataContextPath]);

  const getServerSnapshot = useCallback(() => null, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) as T;
}

/**
 * Hook for resolving StringOrPath values.
 *
 * @param value - String or path binding
 * @param dataContextPath - Current data context
 * @returns Resolved string value
 */
export function useResolvedString(
  value: StringOrPath,
  dataContextPath: string = '/',
): string {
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
export function useResolvedNumber(
  value: NumberOrPath,
  dataContextPath: string = '/',
): number {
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
export function useResolvedBoolean(
  value: BooleanOrPath,
  dataContextPath: string = '/',
): boolean {
  const resolved = useDataBinding(value, dataContextPath);
  return Boolean(resolved);
}
