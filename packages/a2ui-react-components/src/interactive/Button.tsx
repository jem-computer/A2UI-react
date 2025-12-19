/**
 * Button - Interactive button component.
 *
 * Triggers an action when clicked.
 */

import type { Action, ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer, useAction } from '@a2ui/react';

export interface ButtonProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  child: ResolvedComponent;
  primary?: boolean;
  action: Action;
}

export function Button({ id, child, primary, action, dataContextPath, weight }: ButtonProps) {
  const handleClick = useAction(action, id, dataContextPath);

  return (
    <button
      type="button"
      className={`a2ui-button rounded-lg px-4 py-2 font-medium transition-colors ${
        primary
          ? 'bg-primary-600 text-white hover:bg-primary-700'
          : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
      }`}
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
      onClick={handleClick}
    >
      <ComponentRenderer component={child} />
    </button>
  );
}
