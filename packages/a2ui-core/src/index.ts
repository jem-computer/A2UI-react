/**
 * @a2ui/core
 *
 * Framework-agnostic core for the A2UI v0.9 protocol.
 *
 * This package provides:
 * - Zod schemas for runtime validation
 * - TypeScript types inferred from schemas
 * - Message processor (external store pattern)
 * - Path resolver for JSON Pointer data binding
 * - Data store for reactive data model
 * - Component tree builder
 */

// Export all schemas and types
export * from './schemas/index.js';

// Export processor and data binding utilities
export * from './processor/index.js';
