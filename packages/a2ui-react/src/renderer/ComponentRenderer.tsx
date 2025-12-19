/**
 * ComponentRenderer - Recursive component renderer with memoization.
 *
 * Looks up components in the registry and renders them with resolved properties.
 * Uses React.memo with custom comparison for optimal performance.
 */

import React, { memo } from 'react';
import type { ResolvedComponent } from '@a2ui/core';
import { useComponentRegistry } from '../core/A2UIProvider.js';
import { A2UIContext } from '../core/contexts.js';

export interface ComponentRendererProps {
  component: ResolvedComponent;
}

function ComponentRendererInner({ component }: ComponentRendererProps) {
  const registry = useComponentRegistry();
  const context = React.useContext(A2UIContext);

  if (!context) {
    throw new Error('ComponentRenderer must be used within A2UIProvider');
  }

  // Get component implementation from registry
  const Component = registry.get(component.type);

  if (!Component) {
    console.warn(`Component type "${component.type}" not found in registry`);
    return null;
  }

  // Provide component's data context to children
  const componentContext = {
    ...context,
    dataContextPath: component.dataContextPath,
  };

  // Pass all properties to component, plus id, weight, dataContextPath
  return (
    <A2UIContext.Provider value={componentContext}>
      <Component
        id={component.id}
        weight={component.weight}
        dataContextPath={component.dataContextPath}
        {...component.properties}
      />
    </A2UIContext.Provider>
  );
}

/**
 * Memoized component renderer.
 *
 * Custom comparison prevents re-renders when component hasn't changed.
 */
export const ComponentRenderer = memo(
  ComponentRendererInner,
  (prevProps, nextProps) => {
    // Compare component identity and properties
    return (
      prevProps.component.id === nextProps.component.id &&
      prevProps.component.type === nextProps.component.type &&
      prevProps.component.dataContextPath ===
        nextProps.component.dataContextPath &&
      prevProps.component.weight === nextProps.component.weight &&
      shallowEqual(
        prevProps.component.properties,
        nextProps.component.properties,
      )
    );
  },
);

ComponentRenderer.displayName = 'ComponentRenderer';

/**
 * Shallow equality check for objects.
 */
function shallowEqual(obj1: any, obj2: any): boolean {
  if (obj1 === obj2) return true;
  if (!obj1 || !obj2) return false;
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false;

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (obj1[key] !== obj2[key]) return false;
  }

  return true;
}
