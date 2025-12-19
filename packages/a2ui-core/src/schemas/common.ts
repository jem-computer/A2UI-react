/**
 * Common type definitions for the A2UI protocol.
 * Based on /specification/0.9/json/common_types.json
 */

import { z } from 'zod';

// Path binding - references a value in the data model
export const pathBindingSchema = z.object({
  path: z.string(),
});

export type PathBinding = z.infer<typeof pathBindingSchema>;

// Core binding types - value OR path
export const stringOrPathSchema = z.union([z.string(), pathBindingSchema]);

export const numberOrPathSchema = z.union([z.number(), pathBindingSchema]);

export const booleanOrPathSchema = z.union([z.boolean(), pathBindingSchema]);

export const stringArrayOrPathSchema = z.union([
  z.array(z.string()),
  pathBindingSchema,
]);

export type StringOrPath = z.infer<typeof stringOrPathSchema>;
export type NumberOrPath = z.infer<typeof numberOrPathSchema>;
export type BooleanOrPath = z.infer<typeof booleanOrPathSchema>;
export type StringArrayOrPath = z.infer<typeof stringArrayOrPathSchema>;

// Context value for actions - can be string, number, boolean, or path
export const contextValueSchema = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  pathBindingSchema,
]);

export type ContextValue = z.infer<typeof contextValueSchema>;

// Action definition
export const actionSchema = z.object({
  name: z.string(),
  context: z.record(contextValueSchema).optional(),
});

export type Action = z.infer<typeof actionSchema>;

// Children property - array of IDs or template for dynamic generation
export const childrenArraySchema = z.array(z.string());

export const childrenTemplateSchema = z.object({
  componentId: z.string(),
  path: z.string(),
});

export const childrenPropertySchema = z.union([
  childrenArraySchema,
  childrenTemplateSchema,
]);

export type ChildrenArray = z.infer<typeof childrenArraySchema>;
export type ChildrenTemplate = z.infer<typeof childrenTemplateSchema>;
export type ChildrenProperty = z.infer<typeof childrenPropertySchema>;

// Component common properties
export const componentCommonSchema = z.object({
  id: z.string(),
  weight: z.number().optional(),
});

export type ComponentCommon = z.infer<typeof componentCommonSchema>;

// Helper type guards
export function isPathBinding(value: any): value is PathBinding {
  return (
    typeof value === 'object' &&
    value !== null &&
    'path' in value &&
    typeof value.path === 'string'
  );
}

export function isChildrenTemplate(value: any): value is ChildrenTemplate {
  return (
    typeof value === 'object' &&
    value !== null &&
    'componentId' in value &&
    'path' in value
  );
}
