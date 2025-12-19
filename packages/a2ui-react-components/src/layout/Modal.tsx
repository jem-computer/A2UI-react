/**
 * Modal - Dialog overlay component.
 *
 * Displays a modal dialog triggered by an entry point component (e.g., Button).
 * Uses React Portal for rendering overlay.
 */

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import type { ResolvedComponent } from '@a2ui/core';
import { ComponentRenderer } from '@a2ui/react';

export interface ModalProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  entryPointChild: ResolvedComponent;
  contentChild: ResolvedComponent;
}

export function Modal({
  id,
  entryPointChild,
  contentChild,
  weight,
}: ModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="a2ui-modal"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {/* Entry point (button, etc.) */}
      <div onClick={() => setIsOpen(true)}>
        <ComponentRenderer component={entryPointChild} />
      </div>

      {/* Modal overlay */}
      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-lg bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                className="absolute right-2 top-2 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                onClick={() => setIsOpen(false)}
                aria-label="Close modal"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Content */}
              <ComponentRenderer component={contentChild} />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
