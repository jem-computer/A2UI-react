/**
 * Server-to-client and client-to-server message definitions.
 * Based on /specification/0.9/json/server_to_client.json and client_to_server.json
 */

import { z } from 'zod';
import { contextValueSchema } from './common.js';

// Forward reference for component schema (will be imported from components.ts)
// We'll use z.any() here and validate in components.ts
const anyComponentSchema = z.any();

// ===== Server to Client Messages =====

export const createSurfaceMessageSchema = z.object({
  createSurface: z.object({
    surfaceId: z.string(),
    catalogId: z.string(),
  }),
});

export const updateComponentsMessageSchema = z.object({
  updateComponents: z.object({
    surfaceId: z.string(),
    components: z.array(anyComponentSchema).min(1),
  }),
});

export const updateDataModelMessageSchema = z.object({
  updateDataModel: z.object({
    surfaceId: z.string(),
    path: z.string().optional(),
    op: z.enum(['add', 'replace', 'remove']).optional(),
    value: z.any().optional(),
  }),
});

export const deleteSurfaceMessageSchema = z.object({
  deleteSurface: z.object({
    surfaceId: z.string(),
  }),
});

// Union of all server-to-client messages
export const serverMessageSchema = z.union([
  createSurfaceMessageSchema,
  updateComponentsMessageSchema,
  updateDataModelMessageSchema,
  deleteSurfaceMessageSchema,
]);

export type CreateSurfaceMessage = z.infer<typeof createSurfaceMessageSchema>;
export type UpdateComponentsMessage = z.infer<
  typeof updateComponentsMessageSchema
>;
export type UpdateDataModelMessage = z.infer<
  typeof updateDataModelMessageSchema
>;
export type DeleteSurfaceMessage = z.infer<typeof deleteSurfaceMessageSchema>;
export type ServerMessage = z.infer<typeof serverMessageSchema>;

// ===== Client to Server Messages =====

export const userActionMessageSchema = z.object({
  userAction: z.object({
    name: z.string(),
    surfaceId: z.string(),
    sourceComponentId: z.string(),
    timestamp: z.string(),
    context: z.record(z.any()),
  }),
});

export const validationErrorSchema = z.object({
  error: z.object({
    code: z.literal('VALIDATION_FAILED'),
    surfaceId: z.string(),
    path: z.string(),
    message: z.string(),
  }),
});

export const genericErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    surfaceId: z.string(),
    message: z.string(),
  }),
});

export const clientMessageSchema = z.union([
  userActionMessageSchema,
  validationErrorSchema,
  genericErrorSchema,
]);

export type UserActionMessage = z.infer<typeof userActionMessageSchema>;
export type ValidationError = z.infer<typeof validationErrorSchema>;
export type GenericError = z.infer<typeof genericErrorSchema>;
export type ClientMessage = z.infer<typeof clientMessageSchema>;
