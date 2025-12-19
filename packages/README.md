# A2UI v0.9 React Renderer

> ⚠️ **Note**: A2UI v0.9 is a work-in-progress specification that may change significantly. This is a reference implementation to explore the spec as it evolves.

A complete React renderer for the A2UI v0.9 protocol, built with a headless architecture for maximum flexibility and adaptability.

## Packages

- **[@a2ui/core](./packages/a2ui-core)** - Framework-agnostic message processor and data binding engine
- **[@a2ui/react](./packages/a2ui-react)** - React integration layer with hooks and context providers
- **[@a2ui/react-components](./packages/a2ui-react-components)** - Default component library with Tailwind styling (all 17 standard components)

## Quick Start

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Develop with watch mode
pnpm dev
```

## Architecture

The renderer is built with three layers:

1. **Core Layer** (`@a2ui/core`) - Protocol logic
   - Zod schemas for runtime validation
   - Message processor (external store pattern)
   - Path resolver (JSON Pointer)
   - Data store (reactive data model)
   - Component tree builder

2. **React Layer** (`@a2ui/react`) - Framework integration
   - `A2UIProvider` - Context provider
   - `useDataBinding` - Path-based data access
   - `useTwoWayBinding` - Input component binding
   - `useAction` - Action handling
   - `ComponentRenderer` - Recursive rendering
   - `Surface` - Surface component

3. **Component Layer** (`@a2ui/react-components`) - UI implementation
   - All 17 standard components from v0.9 spec
   - Tailwind CSS styling
   - Pluggable component registry

## Design Philosophy

This implementation prioritizes **adaptability** to accommodate spec changes:

- Zod schemas as single source of truth
- Headless core isolates protocol logic
- Monorepo separates concerns
- Centralized path resolution
- Component registry enables extensibility

## Development

This is a monorepo managed with pnpm workspaces and Turborepo.

```bash
# Build a specific package
cd packages/a2ui-core && pnpm build

# Run tests (when available)
pnpm test

# Type check
pnpm lint
```

## License

MIT
