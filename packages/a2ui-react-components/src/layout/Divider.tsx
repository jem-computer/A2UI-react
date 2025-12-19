/**
 * Divider - Visual separator component.
 *
 * Displays a horizontal or vertical dividing line.
 */

import React from 'react';

export interface DividerProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  axis?: 'horizontal' | 'vertical';
}

export function Divider({ id, axis = 'horizontal', weight }: DividerProps) {
  if (axis === 'vertical') {
    return (
      <div
        className="a2ui-divider h-full w-px bg-gray-200"
        data-component-id={id}
        style={weight ? { flexGrow: weight } : undefined}
      />
    );
  }

  return (
    <hr
      className="a2ui-divider border-t border-gray-200"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    />
  );
}
