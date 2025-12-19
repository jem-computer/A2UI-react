/**
 * React contexts for A2UI integration.
 *
 * - A2UIContext: Provides current surface/data context and message processing methods
 * - ComponentRegistryContext: Provides the component registry map
 *
 * Note: Global state is managed by the Zustand store (@a2ui/core/useA2UIStore)
 */

import type { ServerMessage } from '@a2ui/core';
import { createContext } from 'react';

export interface A2UIContextValue {
  surfaceId: string;
  dataContextPath: string;
  onAction?: (action: {
    name: string;
    surfaceId: string;
    sourceComponentId: string;
    context: Record<string, any>;
  }) => void;
  processMessage: (message: ServerMessage) => void;
  processMessages: (messages: ServerMessage[]) => void;
  processStream: (stream: ReadableStream<Uint8Array>) => Promise<void>;
}

export const A2UIContext = createContext<A2UIContextValue | null>(null);

export interface ComponentRegistryContextValue {
  registry: Map<string, React.ComponentType<any>>;
}

export const ComponentRegistryContext = createContext<ComponentRegistryContextValue | null>(null);
