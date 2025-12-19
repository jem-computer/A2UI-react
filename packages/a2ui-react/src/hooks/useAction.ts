/**
 * Action handling hook for interactive components.
 *
 * Resolves action context (path bindings to values) and dispatches
 * the action via the onAction callback provided to A2UIProvider.
 */

import { useContext, useCallback } from 'react';
import { A2UIContext } from '../core/contexts.js';
import type { Action } from '@a2ui/core';
import { isPathBinding } from '@a2ui/core';

/**
 * Hook for handling component actions (e.g., button clicks).
 *
 * Returns a callback that:
 * 1. Resolves all path bindings in the action context to values
 * 2. Calls the onAction callback with the action metadata
 *
 * @param action - Action definition from component
 * @param componentId - ID of the component triggering the action
 * @param dataContextPath - Current data context
 * @returns Callback function to trigger the action
 */
export function useAction(
  action: Action,
  componentId: string,
  dataContextPath: string = '/',
): () => void {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error('useAction must be used within A2UIProvider');
  }

  const { processor, surfaceId, onAction } = context;

  return useCallback(() => {
    // Resolve context values
    const resolvedContext: Record<string, any> = {};

    if (action.context) {
      for (const [key, value] of Object.entries(action.context)) {
        if (isPathBinding(value)) {
          // Resolve path binding to actual value
          resolvedContext[key] = processor.getData(
            surfaceId,
            value.path,
            dataContextPath,
          );
        } else {
          // Use literal value
          resolvedContext[key] = value;
        }
      }
    }

    // Call action handler if provided
    if (onAction) {
      onAction({
        name: action.name,
        surfaceId,
        sourceComponentId: componentId,
        context: resolvedContext,
      });
    }
  }, [action, componentId, dataContextPath, processor, surfaceId, onAction]);
}
