/**
 * CheckBox - Checkbox input component.
 *
 * Two-way bound checkbox with label.
 */

import { useResolvedString, useBooleanTwoWayBinding } from '@a2ui/react';

export interface CheckBoxProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  label: string | { path: string };
  value: boolean | { path: string };
}

export function CheckBox({ id, label, value, dataContextPath, weight }: CheckBoxProps) {
  const resolvedLabel = useResolvedString(label, dataContextPath);
  const [checked, setChecked] = useBooleanTwoWayBinding(value, dataContextPath);

  return (
    <label
      className="a2ui-checkbox flex items-center gap-2"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <span className="text-sm text-gray-700">{resolvedLabel}</span>
    </label>
  );
}
