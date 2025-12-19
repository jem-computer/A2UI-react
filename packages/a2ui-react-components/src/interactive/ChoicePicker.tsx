/**
 * ChoicePicker - Radio or checkbox group component.
 *
 * Two-way bound single or multiple choice selection.
 */

import { useResolvedString, useStringArrayTwoWayBinding } from '@a2ui/react';

export interface ChoiceOption {
  label: string | { path: string };
  value: string;
}

export interface ChoicePickerProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  label: string | { path: string };
  usageHint: 'multipleSelection' | 'mutuallyExclusive';
  options: ChoiceOption[];
  value: string[] | { path: string };
}

export function ChoicePicker({
  id,
  label,
  usageHint,
  options,
  value,
  dataContextPath,
  weight,
}: ChoicePickerProps) {
  const resolvedLabel = useResolvedString(label, dataContextPath);
  const [selectedValues, setSelectedValues] = useStringArrayTwoWayBinding(value, dataContextPath);

  const isMutuallyExclusive = usageHint === 'mutuallyExclusive';

  const handleChange = (optionValue: string, checked: boolean) => {
    if (isMutuallyExclusive) {
      setSelectedValues([optionValue]);
    } else {
      if (checked) {
        setSelectedValues([...selectedValues, optionValue]);
      } else {
        setSelectedValues(selectedValues.filter((v) => v !== optionValue));
      }
    }
  };

  return (
    <div
      className="a2ui-choice-picker flex flex-col gap-2"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      <label className="text-sm font-medium text-gray-700">{resolvedLabel}</label>
      <div className="flex flex-col gap-2">
        {options.map((option) => (
          <ChoiceOption
            key={option.value}
            option={option}
            isSelected={selectedValues.includes(option.value)}
            isMutuallyExclusive={isMutuallyExclusive}
            onChange={(checked) => handleChange(option.value, checked)}
            dataContextPath={dataContextPath}
            name={id}
          />
        ))}
      </div>
    </div>
  );
}

function ChoiceOption({
  option,
  isSelected,
  isMutuallyExclusive,
  onChange,
  dataContextPath,
  name,
}: {
  option: ChoiceOption;
  isSelected: boolean;
  isMutuallyExclusive: boolean;
  onChange: (checked: boolean) => void;
  dataContextPath: string;
  name: string;
}) {
  const resolvedLabel = useResolvedString(option.label, dataContextPath);

  return (
    <label className="flex items-center gap-2">
      <input
        type={isMutuallyExclusive ? 'radio' : 'checkbox'}
        name={name}
        className="h-4 w-4 border-gray-300 text-primary-600 focus:ring-primary-500"
        checked={isSelected}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="text-sm text-gray-700">{resolvedLabel}</span>
    </label>
  );
}
