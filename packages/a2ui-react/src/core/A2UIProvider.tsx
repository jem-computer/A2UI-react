/**
 * A2UIProvider - Main entry point for using A2UI in React.
 *
 * Provides:
 * - Component registry for rendering
 * - Action callback handler
 * - API methods for processing messages and streams
 *
 * Note: State management is handled by the global Zustand store.
 * Use useA2UIStore() from @a2ui/core to access the store directly.
 */

import { useA2UIStore as useStore } from '@a2ui/core';
import React, { useCallback, useMemo } from 'react';
import { A2UIContext, ComponentRegistryContext } from './contexts.js';

export interface A2UIProviderProps {
  children: React.ReactNode;
  components?: Record<string, React.ComponentType<any>>;
  onAction?: (action: {
    name: string;
    surfaceId: string;
    sourceComponentId: string;
    context: Record<string, any>;
  }) => void;
}

export function A2UIProvider({ children, components = {}, onAction }: A2UIProviderProps) {
  // Access the global Zustand store
  const processMessage = useStore((state) => state.processMessage);
  const processMessages = useStore((state) => state.processMessages);

  // Create component registry
  const registry = useMemo(() => new Map(Object.entries(components)), [components]);

  // API for processing JSONL stream
  const processStream = useCallback(
    async (stream: ReadableStream<Uint8Array>) => {
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.trim()) {
              try {
                const message = JSON.parse(line);
                processMessage(message);
              } catch (error) {
                console.error('Failed to parse message:', error, line);
              }
            }
          }
        }

        // Process any remaining buffer
        if (buffer.trim()) {
          try {
            const message = JSON.parse(buffer);
            processMessage(message);
          } catch (error) {
            console.error('Failed to parse final message:', error);
          }
        }
      } catch (error) {
        console.error('Stream processing error:', error);
        throw error;
      }
    },
    [processMessage],
  );

  // Context value (will be overridden by Surface with surfaceId)
  const contextValue = useMemo(
    () => ({
      surfaceId: '',
      dataContextPath: '/',
      onAction,
      processMessage,
      processMessages,
      processStream,
    }),
    [onAction, processMessage, processMessages, processStream],
  );

  return (
    <ComponentRegistryContext.Provider value={{ registry }}>
      <A2UIContext.Provider value={contextValue as any}>{children}</A2UIContext.Provider>
    </ComponentRegistryContext.Provider>
  );
}

/**
 * Hook to access the A2UI context.
 * Throws if used outside of A2UIProvider.
 */
export function useA2UI() {
  const context = React.useContext(A2UIContext);
  if (!context) {
    throw new Error('useA2UI must be used within A2UIProvider');
  }
  return context;
}

/**
 * Hook to access the component registry.
 * Throws if used outside of A2UIProvider.
 */
export function useComponentRegistry() {
  const context = React.useContext(ComponentRegistryContext);
  if (!context) {
    throw new Error('useComponentRegistry must be used within A2UIProvider');
  }
  return context.registry;
}
