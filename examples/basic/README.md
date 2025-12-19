# A2UI Basic Example

A simple contact form demonstrating the A2UI v0.9 protocol with React.

## Features

This example demonstrates:

- Creating a surface with the three-step message pattern (createSurface, updateComponents, updateDataModel)
- Multiple component types (Card, Column, Text, TextField, CheckBox, Button, Divider)
- Two-way data binding with path references
- Action handling with user interactions
- Dynamic data model updates

## Running the Example

```bash
# Install dependencies (from repository root)
pnpm install

# Start the development server
pnpm dev
```

The application will be available at http://localhost:5173/

## How It Works

The example demonstrates the A2UI v0.9 message protocol:

1. **Create Surface**: Initialize a new UI surface with a unique ID and catalog
2. **Update Components**: Define the component tree structure
3. **Update Data Model**: Initialize the data that components bind to

### Component Structure

The contact form uses:
- **Card** - Root container with styling
- **Column** - Vertical layout for form fields
- **Text** - Markdown-enabled text (title and status)
- **TextField** - Input fields for name, email, and message
- **CheckBox** - Newsletter subscription toggle
- **Button** - Submit action trigger
- **Divider** - Visual separator

### Data Binding

Components use path-based data binding:

```typescript
{
  component: 'TextField',
  label: 'Name',
  text: { path: 'form.name' },  // Binds to dataModel.form.name
}
```

### Actions

When the submit button is clicked, it triggers an action handler that:
1. Updates the status message to show success
2. Automatically resets the status after 3 seconds

## Building for Production

```bash
pnpm build
```

The built files will be in the `dist/` directory.
