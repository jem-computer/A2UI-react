/**
 * List - Scrollable list component.
 *
 * Displays children in a vertical or horizontal scrollable list.
 */

import React from 'react';
import type { ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer } from '@a2ui/react';

export interface ListProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  children: ResolvedComponent[];
  direction?: 'vertical' | 'horizontal';
  alignment?: 'start' | 'center' | 'end' | 'stretch';
}

const alignmentMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export function List({
  id,
  children,
  direction = 'vertical',
  alignment = 'stretch',
  weight,
}: ListProps) {
  const isVertical = direction === 'vertical';
  const alignmentClass = alignmentMap[alignment] || 'items-stretch';

  return (
    <div
      className={`a2ui-list flex ${
        isVertical ? 'flex-col overflow-y-auto' : 'flex-row overflow-x-auto'
      } ${alignmentClass} gap-2`}
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {children.map((child) => (
        <ComponentRenderer key={child.id} component={child} />
      ))}
    </div>
  );
}
