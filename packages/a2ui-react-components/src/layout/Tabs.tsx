/**
 * Tabs - Tabbed interface component.
 *
 * Displays multiple tabs with titles, showing one active tab at a time.
 */

import type { ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer, useResolvedString } from '@a2ui/react';
import { useState } from 'react';

export interface TabItem {
  title: string | { path: string };
  child: ResolvedComponent;
}

export interface TabsProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  tabItems: TabItem[];
}

export function Tabs({ id, tabItems, dataContextPath, weight }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!tabItems || tabItems.length === 0) {
    return null;
  }

  return (
    <div
      className="a2ui-tabs"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {/* Tab navigation */}
      <div className="flex border-b border-gray-200" role="tablist">
        {tabItems.map((item, index) => (
          <TabButton
            key={index}
            title={item.title}
            dataContextPath={dataContextPath}
            isActive={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {/* Active tab content */}
      <div className="p-4" role="tabpanel">
        <ComponentRenderer component={tabItems[activeIndex].child} />
      </div>
    </div>
  );
}

function TabButton({
  title,
  dataContextPath,
  isActive,
  onClick,
}: {
  title: string | { path: string };
  dataContextPath: string;
  isActive: boolean;
  onClick: () => void;
}) {
  const resolvedTitle = useResolvedString(title, dataContextPath);

  return (
    <button
      type="button"
      className={`px-4 py-2 font-medium transition-colors ${
        isActive
          ? 'border-b-2 border-primary-500 text-primary-600'
          : 'text-gray-600 hover:text-gray-900'
      }`}
      onClick={onClick}
      role="tab"
      aria-selected={isActive}
    >
      {resolvedTitle}
    </button>
  );
}
