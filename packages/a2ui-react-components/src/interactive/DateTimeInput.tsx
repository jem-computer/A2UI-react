/**
 * DateTimeInput - Date/time picker component.
 *
 * Two-way bound date and/or time input.
 */

import { useResolvedString, useTwoWayBinding } from '@a2ui/react';

export interface DateTimeInputProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  value: string | { path: string };
  enableDate?: boolean;
  enableTime?: boolean;
  outputFormat?: string;
  label?: string | { path: string };
}

export function DateTimeInput({
  id,
  value,
  enableDate = true,
  enableTime = false,
  label,
  dataContextPath,
  weight,
}: DateTimeInputProps) {
  // Always call hook - pass fallback when label is undefined
  const resolvedLabelFromPath = useResolvedString(label || { path: '' }, dataContextPath);
  const resolvedLabel = label ? resolvedLabelFromPath : undefined;
  const [dateValue, setDateValue] = useTwoWayBinding(value, dataContextPath);

  // Determine input type based on enableDate and enableTime
  const inputType = enableDate && enableTime ? 'datetime-local' : enableDate ? 'date' : 'time';

  return (
    <div
      className="a2ui-datetime-input flex flex-col gap-1"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {resolvedLabel && (
        <label className="text-sm font-medium text-gray-700">{resolvedLabel}</label>
      )}
      <input
        type={inputType}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        value={dateValue}
        onChange={(e) => setDateValue(e.target.value)}
      />
    </div>
  );
}
