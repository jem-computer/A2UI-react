/**
 * React contexts for A2UI integration.
 *
 * - A2UIContext: Provides the message processor and current surface/data context
 * - ComponentRegistryContext: Provides the component registry map
 */

import { createContext } from 'react';
import type { MessageProcessor } from '@a2ui/core';

export interface A2UIContextValue {
  processor: MessageProcessor;
  surfaceId: string;
  dataContextPath: string;
  onAction?: (action: {
    name: string;
    surfaceId: string;
    sourceComponentId: string;
    context: Record<string, any>;
  }) => void;
}

export const A2UIContext = createContext<A2UIContextValue | null>(null);

export interface ComponentRegistryContextValue {
  registry: Map<string, React.ComponentType<any>>;
}

export const ComponentRegistryContext = createContext<ComponentRegistryContextValue | null>(null);
