# A2UI v0.9 React Renderer - Implementation Plan

## ⚠️ Important: v0.9 Specification Status

**v0.9 is a work-in-progress and may change significantly over the next few weeks.**

From the A2UI team: _"We haven't yet finished the formal review, or even had a lot of debate yet, around 0.9, so it might still change quite a bit. If I were to 'read the weather' around it, I'd say there's some interest in revising the data model some more, and perhaps some theming work to be done. In general, the approach of moving away from structured output to a more readable and modular schema has been well received."_

**Implications for this implementation:**

- This is an **exploratory implementation** to explore the v0.9 spec as it stands today
- The architecture prioritizes **adaptability and modularity** to accommodate spec changes
- Zod schemas provide a **single source of truth** that can be updated as the spec evolves
- The **headless core** isolates protocol logic from UI, making updates easier
- Expect to iterate and refactor as the spec solidifies

## Overview

Build a minimum-viable React renderer for A2UI v0.9 specification with:

- **Headless architecture**: Framework-agnostic core + React integration layer + default components
- **Full protocol support**: All 17 standard components from the v0.9 catalog
- **Runtime validation**: Zod schemas for type safety and protocol validation
- **Modern React patterns**: useSyncExternalStore, hooks, context, memoization
- **Polished defaults**: Tailwind CSS styling for production-ready components

## Architecture Summary

```
┌─────────────────────────────────────────────────────────────┐
│  @a2ui/core (Framework-agnostic)                            │
│  - Zod schemas (source of truth)                            │
│  - MessageProcessor (external store)                        │
│  - PathResolver (JSON Pointer)                              │
│  - DataStore (reactive data model)                          │
│  - ComponentTree (builds tree from flat components)         │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│  @a2ui/react (React integration)                            │
│  - A2UIProvider (context provider)                          │
│  - useA2UIStore (useSyncExternalStore hook)                 │
│  - useDataBinding (path-based data access)                  │
│  - useTwoWayBinding (input components)                      │
│  - ComponentRenderer (recursive rendering)                  │
│  - Surface (surface component)                              │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│  @a2ui/react-components (Default implementation)            │
│  - All 17 standard components                               │
│  - Tailwind CSS styling                                     │
│  - Component registry                                       │
└─────────────────────────────────────────────────────────────┘
```

## Package Structure

```
/Users/jem/code/111ecosystem/a2ui-sketchbook/
├── packages/
│   ├── a2ui-core/               # Framework-agnostic core
│   │   ├── src/
│   │   │   ├── schemas/         # Zod schemas (generated from JSON)
│   │   │   │   ├── common.ts
│   │   │   │   ├── messages.ts
│   │   │   │   ├── components.ts
│   │   │   │   └── index.ts
│   │   │   ├── processor/
│   │   │   │   ├── MessageProcessor.ts
│   │   │   │   ├── PathResolver.ts
│   │   │   │   ├── DataStore.ts
│   │   │   │   └── ComponentTree.ts
│   │   │   ├── types/
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── a2ui-react/              # React integration
│   │   ├── src/
│   │   │   ├── core/
│   │   │   │   ├── A2UIProvider.tsx
│   │   │   │   ├── contexts.ts
│   │   │   │   └── useA2UIStore.ts
│   │   │   ├── hooks/
│   │   │   │   ├── useDataBinding.ts
│   │   │   │   ├── useTwoWayBinding.ts
│   │   │   │   └── useAction.ts
│   │   │   ├── renderer/
│   │   │   │   ├── ComponentRenderer.tsx
│   │   │   │   └── Surface.tsx
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── a2ui-react-components/   # Default component library
│       ├── src/
│       │   ├── primitives/      # Text, Image, Icon, Video, AudioPlayer
│       │   ├── layout/          # Row, Column, List, Card, Tabs, Divider, Modal
│       │   ├── interactive/     # Button, CheckBox, TextField, DateTimeInput, ChoicePicker, Slider
│       │   ├── registry.ts
│       │   ├── styles/
│       │   │   └── index.css    # Tailwind styles
│       │   └── index.ts
│       ├── package.json
│       ├── tsconfig.json
│       └── tailwind.config.js
│
├── examples/
│   ├── basic/                   # Contact form demo
│   └── streaming/               # Streaming updates demo
│
├── package.json                 # Root workspace config
├── turbo.json                   # Turborepo config
└── tsconfig.json                # Base TypeScript config
```

## Implementation Phases

### Phase 1: Project Setup & Monorepo ✅

1. Initialize monorepo structure with workspaces
2. Create `package.json` for each package with dependencies
3. Set up TypeScript configurations with project references
4. Configure Turborepo for build orchestration
5. Set up Tailwind CSS in a2ui-react-components

**Key Files:**

- `/Users/jem/code/111ecosystem/a2ui-sketchbook/package.json`
- `/Users/jem/code/111ecosystem/a2ui-sketchbook/turbo.json`
- `/Users/jem/code/111ecosystem/a2ui-sketchbook/tsconfig.json`

### Phase 2: Core Package - Zod Schemas 🔄

Convert JSON schemas to Zod schemas (source of truth for types and validation)

**Reference schemas:**

- `/Users/jem/code/111ecosystem/a2ui-sketchbook/a2ui/specification/0.9/json/common_types.json`
- `/Users/jem/code/111ecosystem/a2ui-sketchbook/a2ui/specification/0.9/json/standard_catalog_definition.json`
- `/Users/jem/code/111ecosystem/a2ui-sketchbook/a2ui/specification/0.9/json/server_to_client.json`
- `/Users/jem/code/111ecosystem/a2ui-sketchbook/a2ui/specification/0.9/json/client_to_server.json`

**Create:**

- `packages/a2ui-core/src/schemas/common.ts` - stringOrPath, numberOrPath, booleanOrPath, childrenProperty, action, etc. ✅
- `packages/a2ui-core/src/schemas/components.ts` - All 17 component schemas with discriminated union ✅
- `packages/a2ui-core/src/schemas/messages.ts` - createSurface, updateComponents, updateDataModel, deleteSurface ✅
- `packages/a2ui-core/src/schemas/index.ts` - Re-export all schemas and inferred types

### Phase 3: Core Package - Message Processor

Implement external store pattern for React integration

**Create:**

- `packages/a2ui-core/src/processor/PathResolver.ts`
  - `resolve(path, dataContextPath)` - Resolves relative/absolute paths
  - `toSegments(path)` - Splits JSON Pointer into segments

- `packages/a2ui-core/src/processor/DataStore.ts`
  - `get(path)` - Retrieve data at JSON Pointer path
  - `set(path, value)` - Set data at path
  - `remove(path)` - Remove data at path
  - Internal Map-based storage for reactive updates

- `packages/a2ui-core/src/processor/ComponentTree.ts`
  - `buildNode(componentId, dataContextPath)` - Recursively build component tree
  - `resolveProperty(value, dataContextPath)` - Resolve properties (children, templates, etc.)
  - `resolveTemplate(template, dataContextPath)` - Generate children from data arrays

- `packages/a2ui-core/src/processor/MessageProcessor.ts`
  - `subscribe(callback)` - External store subscription interface
  - `getSnapshot()` - Return current state (Map of surfaces)
  - `processMessage(message)` - Handle all 4 message types
  - `handleCreateSurface()`, `handleUpdateComponents()`, `handleUpdateDataModel()`, `handleDeleteSurface()`
  - `getData(surfaceId, path, dataContextPath)` - For components to read data
  - `setData(surfaceId, path, dataContextPath, value)` - For two-way binding

**Reference implementation:**

- `/Users/jem/code/111ecosystem/a2UI/renderers/lit/src/0.8/data/model-processor.ts` (for logic patterns)

### Phase 4: React Package - Provider & Hooks

Idiomatic React integration layer

**Create:**

- `packages/a2ui-react/src/core/contexts.ts`
  - `A2UIContext` - Provides processor, surfaceId, dataContextPath
  - `ComponentRegistryContext` - Provides component registry map

- `packages/a2ui-react/src/core/useA2UIStore.ts`
  - `useA2UIStore(processor)` - useSyncExternalStore wrapper
  - `useSurface(processor, surfaceId)` - Subscribe to specific surface

- `packages/a2ui-react/src/core/A2UIProvider.tsx`
  - Accept `components` prop (component registry)
  - Accept `onAction` callback for user actions
  - Create MessageProcessor instance (stable ref)
  - Provide API: `processMessage`, `processStream`
  - Render ComponentRegistryContext + A2UIContext

- `packages/a2ui-react/src/hooks/useDataBinding.ts`
  - `useDataBinding<T>(value, dataContextPath)` - Generic hook
  - `useResolvedString(value, dataContextPath)` - Typed helper
  - `useResolvedNumber(value, dataContextPath)` - Typed helper
  - `useResolvedBoolean(value, dataContextPath)` - Typed helper
  - Subscribe to processor via useSyncExternalStore

- `packages/a2ui-react/src/hooks/useTwoWayBinding.ts`
  - `useTwoWayBinding(value, dataContextPath)` - Returns [currentValue, setValue]
  - For input components (TextField, CheckBox, etc.)
  - Calls `processor.setData()` on changes

- `packages/a2ui-react/src/hooks/useAction.ts`
  - `useAction(action, componentId, dataContextPath)` - Returns callback
  - Resolves context paths before dispatching
  - Calls `onAction` from provider

### Phase 5: React Package - Renderer

Recursive component rendering with memoization

**Create:**

- `packages/a2ui-react/src/renderer/ComponentRenderer.tsx`
  - `ComponentRenderer({ component })` - Renders single component
  - Looks up component type in registry
  - Passes id, weight, dataContextPath, and all properties
  - React.memo with custom comparison for performance

- `packages/a2ui-react/src/renderer/Surface.tsx`
  - `Surface({ surfaceId })` - Top-level surface renderer
  - Uses `useSurface(processor, surfaceId)` to subscribe
  - Renders root component from componentTree
  - Provides nested A2UIContext with surfaceId and dataContextPath

### Phase 6: Component Library - Layout Components

Implement all layout components first (foundation for others)

**Create (packages/a2ui-react-components/src/layout/):**

1. **Row.tsx**
   - Props: children (ResolvedComponent[]), distribution, alignment
   - Flexbox: `display: flex; flex-direction: row`
   - Map distribution/alignment to CSS values
   - Render children with ComponentRenderer

2. **Column.tsx**
   - Props: children, distribution, alignment
   - Flexbox: `display: flex; flex-direction: column`
   - Similar to Row but vertical

3. **List.tsx**
   - Props: children, direction, alignment
   - Scrollable container
   - Support vertical/horizontal layout
   - Map children with ComponentRenderer

4. **Card.tsx**
   - Props: child (single ResolvedComponent)
   - Card styling with Tailwind (border, shadow, padding)
   - Render single child with ComponentRenderer

5. **Tabs.tsx**
   - Props: tabItems (array of { title, child })
   - Tab navigation with active state
   - Render active tab's child component
   - Use `useResolvedString` for titles

6. **Divider.tsx**
   - Props: axis (horizontal/vertical)
   - Simple `<hr>` or vertical line
   - Tailwind styling

7. **Modal.tsx**
   - Props: entryPointChild, contentChild
   - Entry point opens modal (button, etc.)
   - Content displayed in overlay
   - Use React state for open/closed
   - Portal-based rendering

### Phase 7: Component Library - Primitive Components

**Create (packages/a2ui-react-components/src/primitives/):**

1. **Text.tsx**
   - Props: text (StringOrPath), usageHint (h1-h5, caption, body)
   - Use `useResolvedString(text, dataContextPath)`
   - Support Markdown rendering (react-markdown)
   - Map usageHint to semantic HTML (h1, h2, div, etc.)

2. **Image.tsx**
   - Props: url (StringOrPath), fit, usageHint
   - Use `useResolvedString(url, dataContextPath)`
   - Map fit to CSS object-fit
   - Tailwind sizing classes based on usageHint

3. **Icon.tsx**
   - Props: name (string or StringOrPath)
   - Icon set: 60+ icons from schema
   - Use Lucide React or similar icon library
   - Map icon names to components

4. **Video.tsx**
   - Props: url (StringOrPath)
   - HTML5 `<video>` element with controls

5. **AudioPlayer.tsx**
   - Props: url (StringOrPath), description
   - HTML5 `<audio>` element with controls
   - Display description text

### Phase 8: Component Library - Interactive Components

**Create (packages/a2ui-react-components/src/interactive/):**

1. **Button.tsx**
   - Props: child (ResolvedComponent), primary, action
   - Use `useAction(action, id, dataContextPath)`
   - Render child with ComponentRenderer
   - Tailwind button styles (primary variant)

2. **CheckBox.tsx**
   - Props: label (StringOrPath), value (BooleanOrPath)
   - Use `useTwoWayBinding(value, dataContextPath)`
   - Use `useResolvedString(label, dataContextPath)`
   - HTML checkbox input with label

3. **TextField.tsx**
   - Props: label, text, usageHint, validationRegexp
   - Use `useTwoWayBinding(text, dataContextPath)`
   - Map usageHint to input type (text, password, number, textarea)
   - HTML pattern attribute for validation

4. **DateTimeInput.tsx**
   - Props: value, enableDate, enableTime, outputFormat, label
   - Use `useTwoWayBinding(value, dataContextPath)`
   - HTML date/time input types
   - Format output as ISO 8601

5. **ChoicePicker.tsx**
   - Props: label, usageHint, options, value (StringArrayOrPath)
   - Use `useTwoWayBinding(value, dataContextPath)` (array binding)
   - Render as radio group (mutuallyExclusive) or checkbox group (multipleSelection)
   - Map option labels with `useResolvedString`

6. **Slider.tsx**
   - Props: label, min, max, value (NumberOrPath)
   - Use `useTwoWayBinding(value, dataContextPath)` (number variant)
   - HTML range input

### Phase 9: Component Registry & Styling

**Create:**

- `packages/a2ui-react-components/src/registry.ts`
  - Export `registry` object mapping component names to implementations
  - `{ Text, Image, Icon, ..., Slider }`

- `packages/a2ui-react-components/src/styles/index.css`
  - Tailwind CSS imports and base styles
  - Component-specific utility classes
  - Consistent spacing, colors, typography

- `packages/a2ui-react-components/tailwind.config.js` ✅
  - Custom theme configuration
  - Color palette, spacing scale
  - Component variants

### Phase 10: Examples

**Create basic example:**

- `examples/basic/src/App.tsx`
  - Contact form with name, email, submit button
  - Demonstrates static components and two-way binding
  - Shows action handling

**Create streaming example:**

- `examples/streaming/src/App.tsx`
  - Connect to streaming endpoint
  - Demonstrates dynamic list rendering with templates
  - Shows incremental UI updates

Both examples:

- Import `A2UIProvider`, `Surface` from `@a2ui/react`
- Import component registry from `@a2ui/react-components`
- Include Tailwind CSS

### Phase 11: Testing & Documentation

**Testing:**

- Unit tests for PathResolver, DataStore, ComponentTree
- Integration tests for hooks (useDataBinding, useTwoWayBinding)
- Component tests for each of the 17 components
- E2E test for streaming flow

**Documentation:**

- README for each package
- API documentation
- Usage examples
- Migration guide from v0.8 (if needed)

## Critical Files Reference

**Specification (source of truth):**

- `/Users/jem/code/111ecosystem/a2ui-sketchbook/a2ui/specification/0.9/docs/a2ui_protocol.md`
- `/Users/jem/code/111ecosystem/a2ui-sketchbook/a2ui/specification/0.9/json/*.json`

**Reference implementations (patterns only, v0.8):**

- `/Users/jem/code/111ecosystem/a2UI/renderers/lit/src/0.8/data/model-processor.ts`
- `/Users/jem/code/111ecosystem/a2UI/renderers/lit/src/0.8/ui/root.ts`
- `/Users/jem/code/111ecosystem/a2UI/renderers/angular/src/lib/rendering/renderer.ts`

## Key Design Decisions

1. **Zod as source of truth**: Runtime validation + TypeScript types from single definition
   - **Adaptability benefit**: When spec changes, update Zod schemas and types auto-update everywhere
2. **External store pattern**: useSyncExternalStore for optimal React performance
   - **Adaptability benefit**: Protocol logic isolated from React, easier to update
3. **Monorepo architecture**: Clean separation of concerns, pluggable components
   - **Adaptability benefit**: Core protocol changes don't require React or component updates
4. **Path-based data binding**: JSON Pointer with relative/absolute resolution
   - **Adaptability benefit**: If data model changes, PathResolver is the only update point
5. **Recursive rendering**: Natural mapping from component tree to React tree
   - **Adaptability benefit**: Component structure changes handled in ComponentTree builder
6. **Two-way binding**: Automatic for input components via useTwoWayBinding hook
   - **Adaptability benefit**: Data binding logic centralized in hooks
7. **Tailwind CSS**: Production-ready defaults, easy to override
   - **Adaptability benefit**: If theming work lands in spec, Tailwind config is single update point
8. **Component registry**: Users can provide custom implementations via A2UIProvider
   - **Adaptability benefit**: New components can be added without changing core architecture
9. **Streaming first**: Built-in support for JSONL message streams
   - **Adaptability benefit**: Message processing is message-type agnostic
10. **React best practices**: Hooks, context, memoization, stable refs
    - **Adaptability benefit**: Standard patterns make refactoring safer and easier

## Success Criteria

- [ ] All 4 message types processed correctly (createSurface, updateComponents, updateDataModel, deleteSurface)
- [ ] All 17 components render properly
- [ ] Data binding works for all `*OrPath` types
- [ ] Two-way binding updates data model reactively
- [ ] Template-based list rendering generates components from data arrays
- [ ] Relative and absolute path resolution works correctly
- [ ] Actions dispatch with resolved context
- [ ] Custom components can be provided via registry
- [ ] Examples run and demonstrate key features
- [ ] TypeScript types are fully inferred from Zod schemas
- [ ] No unnecessary re-renders (memoization works)
- [ ] Streaming updates work incrementally

## Next Steps

1. Start with Phase 1 (project setup) ✅
2. Complete Phase 2 (Zod schemas) 🔄
3. Build packages in dependency order: core → react → components
4. Test each package as it's built
5. Build examples to validate the full stack
6. Iterate based on testing and feedback
