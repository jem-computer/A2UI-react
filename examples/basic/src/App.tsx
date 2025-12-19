import { MessageProcessor } from '@a2ui/core';
import { A2UIProvider, Surface } from '@a2ui/react';
import { defaultComponents } from '@a2ui/react-components';
import { useCallback, useEffect, useMemo } from 'react';

function App() {
  // Create a stable processor instance
  const processor = useMemo(() => new MessageProcessor(), []);

  // Initialize the surface on mount
  useEffect(() => {
    // Step 1: Create the surface
    processor.processMessage({
      createSurface: {
        surfaceId: 'contact-form',
        catalogId: 'a2ui.dev:standard',
      },
    });

    // Step 2: Add components
    processor.processMessage({
      updateComponents: {
        surfaceId: 'contact-form',
        components: [
        {
          id: 'root',
          component: 'Card',
          child: 'main-column',
        },
        {
          id: 'main-column',
          component: 'Column',
          children: ['title', 'form-column', 'divider', 'status'],
          distribution: 'start',
          alignment: 'stretch',
        },
        {
          id: 'title',
          component: 'Text',
          text: '# Contact Form',
          usageHint: 'h2',
        },
        {
          id: 'form-column',
          component: 'Column',
          children: ['name-field', 'email-field', 'message-field', 'subscribe-check', 'submit-button'],
          distribution: 'start',
          alignment: 'stretch',
        },
        {
          id: 'name-field',
          component: 'TextField',
          label: 'Name',
          text: { path: 'form.name' },
          usageHint: 'shortText',
        },
        {
          id: 'email-field',
          component: 'TextField',
          label: 'Email',
          text: { path: 'form.email' },
          usageHint: 'shortText',
        },
        {
          id: 'message-field',
          component: 'TextField',
          label: 'Message',
          text: { path: 'form.message' },
          usageHint: 'longText',
        },
        {
          id: 'subscribe-check',
          component: 'CheckBox',
          label: 'Subscribe to newsletter',
          value: { path: 'form.subscribe' },
        },
        {
          id: 'submit-button',
          component: 'Button',
          child: 'submit-text',
          primary: true,
          action: {
            sourceComponentId: 'submit-button',
            context: {},
          },
        },
        {
          id: 'submit-text',
          component: 'Text',
          text: 'Submit',
        },
        {
          id: 'divider',
          component: 'Divider',
          axis: 'horizontal',
        },
        {
          id: 'status',
          component: 'Text',
          text: { path: 'status' },
          usageHint: 'caption',
        },
      ],
      },
    });

    // Step 3: Initialize the data model
    processor.processMessage({
      updateDataModel: {
        surfaceId: 'contact-form',
        op: 'replace',
        path: '/',
        value: {
          form: {
            name: '',
            email: '',
            message: '',
            subscribe: false,
          },
          status: 'Fill out the form and click Submit',
        },
      },
    });
  }, [processor]);

  const handleAction = useCallback((payload: {
    surfaceId: string;
    sourceComponentId: string;
    context: Record<string, any>;
  }) => {
    console.log('Action received:', payload);

    // Simulate form submission
    if (payload.sourceComponentId === 'submit-button') {
      processor.processMessage({
        updateDataModel: {
          surfaceId: 'contact-form',
          op: 'replace',
          path: '/status',
          value: 'Form submitted successfully! ✓',
        },
      });

      // Reset status after 3 seconds
      setTimeout(() => {
        processor.processMessage({
          updateDataModel: {
            surfaceId: 'contact-form',
            op: 'replace',
            path: '/status',
            value: 'Fill out the form and click Submit',
          },
        });
      }, 3000);
    }
  }, [processor]);

  console.log(defaultComponents)

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">A2UI React Renderer</h1>
          <p className="text-gray-600">
            Example demonstrating the A2UI v0.9 protocol with React
          </p>
        </div>



        <A2UIProvider
          components={defaultComponents}
          processor={processor}
          onAction={handleAction}
        >
          <Surface surfaceId="contact-form" />
        </A2UIProvider>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">How it works</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• The form above is rendered from A2UI messages</li>
            <li>• All form fields use two-way data binding</li>
            <li>• The Submit button triggers an action handler</li>
            <li>• Form state is managed by the A2UI data model</li>
            <li>• Try typing in the fields - changes are automatically synced!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
