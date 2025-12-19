/**
 * Row - Horizontal flexbox layout component.
 *
 * Arranges children horizontally with configurable distribution and alignment.
 */

import React from 'react';
import type { ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer } from '@a2ui/react';

export interface RowProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  children: ResolvedComponent[];
  distribution?:
    | 'center'
    | 'end'
    | 'spaceAround'
    | 'spaceBetween'
    | 'spaceEvenly'
    | 'start'
    | 'stretch';
  alignment?: 'start' | 'center' | 'end' | 'stretch';
}

const distributionMap = {
  center: 'justify-center',
  end: 'justify-end',
  spaceAround: 'justify-around',
  spaceBetween: 'justify-between',
  spaceEvenly: 'justify-evenly',
  start: 'justify-start',
  stretch: 'justify-stretch',
};

const alignmentMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export function Row({
  id,
  children,
  distribution = 'start',
  alignment = 'stretch',
  weight,
}: RowProps) {
  const distributionClass = distributionMap[distribution] || 'justify-start';
  const alignmentClass = alignmentMap[alignment] || 'items-stretch';

  return (
    <div
      className={`a2ui-row flex flex-row ${distributionClass} ${alignmentClass} gap-2`}
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {children.map((child) => (
        <ComponentRenderer key={child.id} component={child} />
      ))}
    </div>
  );
}
