/**
 * TextField - Text input component.
 *
 * Two-way bound text input with label and validation.
 */

import { useResolvedString, useTwoWayBinding } from '@a2ui/react';

export interface TextFieldProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  label: string | { path: string };
  text?: string | { path: string };
  usageHint?: 'longText' | 'number' | 'shortText' | 'obscured';
  validationRegexp?: string;
}

export function TextField({
  id,
  label,
  text,
  usageHint = 'shortText',
  validationRegexp,
  dataContextPath,
  weight,
}: TextFieldProps) {
  const resolvedLabel = useResolvedString(label, dataContextPath);
  const [value, setValue] = useTwoWayBinding(text || '', dataContextPath);

  const inputType =
    usageHint === 'obscured' ? 'password' : usageHint === 'number' ? 'number' : 'text';
  const isLongText = usageHint === 'longText';

  const commonClasses =
    'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500';

  return (
    <div
      className="a2ui-text-field flex flex-col gap-1"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      <label className="text-sm font-medium text-gray-700">{resolvedLabel}</label>
      {isLongText ? (
        <textarea
          className={commonClasses}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={4}
        />
      ) : (
        <input
          type={inputType}
          className={commonClasses}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          pattern={validationRegexp}
        />
      )}
    </div>
  );
}
