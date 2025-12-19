/**
 * Column - Vertical flexbox layout component.
 *
 * Arranges children vertically with configurable distribution and alignment.
 */

import React from 'react';
import type { ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer } from '@a2ui/react';

export interface ColumnProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  children: ResolvedComponent[];
  distribution?:
    | 'start'
    | 'center'
    | 'end'
    | 'spaceBetween'
    | 'spaceAround'
    | 'spaceEvenly'
    | 'stretch';
  alignment?: 'center' | 'end' | 'start' | 'stretch';
}

const distributionMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  spaceBetween: 'justify-between',
  spaceAround: 'justify-around',
  spaceEvenly: 'justify-evenly',
  stretch: 'justify-stretch',
};

const alignmentMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export function Column({
  id,
  children,
  distribution = 'start',
  alignment = 'stretch',
  weight,
}: ColumnProps) {
  const distributionClass = distributionMap[distribution] || 'justify-start';
  const alignmentClass = alignmentMap[alignment] || 'items-stretch';

  return (
    <div
      className={`a2ui-column flex flex-col ${distributionClass} ${alignmentClass} gap-2`}
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {children.map((child) => (
        <ComponentRenderer key={child.id} component={child} />
      ))}
    </div>
  );
}
