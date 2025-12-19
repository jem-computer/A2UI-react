/**
 * A2UIProvider - Main entry point for using A2UI in React.
 *
 * Provides:
 * - MessageProcessor instance (stable reference)
 * - Component registry for rendering
 * - Action callback handler
 * - API methods for processing messages and streams
 */

import React, { useMemo, useCallback, useRef } from 'react';
import { MessageProcessor, type ServerMessage } from '@a2ui/core';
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
  processor?: MessageProcessor;
}

export function A2UIProvider({
  children,
  components = {},
  onAction,
  processor: externalProcessor,
}: A2UIProviderProps) {
  // Create stable processor instance (or use provided one)
  const internalProcessorRef = useRef<MessageProcessor>();
  if (!internalProcessorRef.current) {
    internalProcessorRef.current = new MessageProcessor();
  }

  const processor = externalProcessor || internalProcessorRef.current;

  // Create component registry
  const registry = useMemo(
    () => new Map(Object.entries(components)),
    [components],
  );

  // API for processing single message
  const processMessage = useCallback(
    (message: ServerMessage) => {
      processor.processMessage(message);
    },
    [processor],
  );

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
                processor.processMessage(message);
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
            processor.processMessage(message);
          } catch (error) {
            console.error('Failed to parse final message:', error);
          }
        }
      } catch (error) {
        console.error('Stream processing error:', error);
        throw error;
      }
    },
    [processor],
  );

  // Context value (will be overridden by Surface with surfaceId)
  const contextValue = useMemo(
    () => ({
      processor,
      surfaceId: '',
      dataContextPath: '/',
      onAction,
      processMessage,
      processStream,
    }),
    [processor, onAction, processMessage, processStream],
  );

  return (
    <ComponentRegistryContext.Provider value={{ registry }}>
      <A2UIContext.Provider value={contextValue as any}>
        {children}
      </A2UIContext.Provider>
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
