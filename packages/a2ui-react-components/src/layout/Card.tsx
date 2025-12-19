/**
 * Card - Container with card-like styling.
 *
 * Wraps a single child component in a card with border, shadow, and padding.
 */

import React from 'react';
import type { ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer } from '@a2ui/react';

export interface CardProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  child: ResolvedComponent;
}

export function Card({ id, child, weight }: CardProps) {
  return (
    <div
      className="a2ui-card rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      <ComponentRenderer component={child} />
    </div>
  );
}
