/**
 * Two-way data binding hooks for input components.
 *
 * These hooks provide both read and write access to the data model,
 * enabling interactive components like TextField, CheckBox, etc. to
 * update the data model as the user interacts with them.
 */

import type { BooleanOrPath, NumberOrPath, StringArrayOrPath, StringOrPath } from '@a2ui/core';
import { isPathBinding, useA2UIStore as useStore } from '@a2ui/core';
import { useCallback, useContext } from 'react';
import { A2UIContext } from '../core/contexts.js';
import { useDataBinding } from './useDataBinding.js';

/**
 * Hook for two-way binding of string values.
 * Returns [currentValue, setValue] tuple.
 *
 * @param value - String or path binding
 * @param dataContextPath - Current data context
 * @returns Tuple of [value, setValue]
 */
export function useTwoWayBinding(
  value: StringOrPath,
  dataContextPath: string = '/',
): [string, (newValue: string) => void] {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error('useTwoWayBinding must be used within A2UIProvider');
  }

  const { surfaceId } = context;
  const setData = useStore((state) => state.setData);

  // Get current value
  const currentValue = useDataBinding(value, dataContextPath);
  const stringValue = currentValue?.toString() ?? '';

  // Create setter
  const setValue = useCallback(
    (newValue: string) => {
      if (isPathBinding(value)) {
        setData(surfaceId, value.path, dataContextPath, newValue);
      }
    },
    [setData, surfaceId, value, dataContextPath],
  );

  return [stringValue, setValue];
}

/**
 * Hook for two-way binding of number values.
 *
 * @param value - Number or path binding
 * @param dataContextPath - Current data context
 * @returns Tuple of [value, setValue]
 */
export function useNumberTwoWayBinding(
  value: NumberOrPath,
  dataContextPath: string = '/',
): [number, (newValue: number) => void] {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error('useNumberTwoWayBinding must be used within A2UIProvider');
  }

  const { surfaceId } = context;
  const setData = useStore((state) => state.setData);

  const currentValue = useDataBinding(value, dataContextPath);
  const numberValue =
    typeof currentValue === 'number' ? currentValue : parseFloat(currentValue) || 0;

  const setValue = useCallback(
    (newValue: number) => {
      if (isPathBinding(value)) {
        setData(surfaceId, value.path, dataContextPath, newValue);
      }
    },
    [setData, surfaceId, value, dataContextPath],
  );

  return [numberValue, setValue];
}

/**
 * Hook for two-way binding of boolean values.
 *
 * @param value - Boolean or path binding
 * @param dataContextPath - Current data context
 * @returns Tuple of [value, setValue]
 */
export function useBooleanTwoWayBinding(
  value: BooleanOrPath,
  dataContextPath: string = '/',
): [boolean, (newValue: boolean) => void] {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error('useBooleanTwoWayBinding must be used within A2UIProvider');
  }

  const { surfaceId } = context;
  const setData = useStore((state) => state.setData);

  const currentValue = useDataBinding(value, dataContextPath);
  const booleanValue = Boolean(currentValue);

  const setValue = useCallback(
    (newValue: boolean) => {
      if (isPathBinding(value)) {
        setData(surfaceId, value.path, dataContextPath, newValue);
      }
    },
    [setData, surfaceId, value, dataContextPath],
  );

  return [booleanValue, setValue];
}

/**
 * Hook for two-way binding of string array values (for ChoicePicker).
 *
 * @param value - String array or path binding
 * @param dataContextPath - Current data context
 * @returns Tuple of [value, setValue]
 */
export function useStringArrayTwoWayBinding(
  value: StringArrayOrPath,
  dataContextPath: string = '/',
): [string[], (newValue: string[]) => void] {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error('useStringArrayTwoWayBinding must be used within A2UIProvider');
  }

  const { surfaceId } = context;
  const setData = useStore((state) => state.setData);

  const currentValue = useDataBinding(value, dataContextPath);
  const arrayValue = Array.isArray(currentValue) ? currentValue : [];

  const setValue = useCallback(
    (newValue: string[]) => {
      if (isPathBinding(value)) {
        setData(surfaceId, value.path, dataContextPath, newValue);
      }
    },
    [setData, surfaceId, value, dataContextPath],
  );

  return [arrayValue, setValue];
}
