/**
 * Slider - Range slider component.
 *
 * Two-way bound numeric slider input.
 */

import { useNumberTwoWayBinding, useResolvedString } from '@a2ui/react';

export interface SliderProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  label?: string | { path: string };
  min?: number;
  max?: number;
  value: number | { path: string };
}

export function Slider({
  id,
  label,
  min = 0,
  max = 100,
  value,
  dataContextPath,
  weight,
}: SliderProps) {
  // Always call hook - pass fallback when label is undefined
  const resolvedLabelFromPath = useResolvedString(label || { path: '' }, dataContextPath);
  const resolvedLabel = label ? resolvedLabelFromPath : undefined;
  const [sliderValue, setSliderValue] = useNumberTwoWayBinding(value, dataContextPath);

  return (
    <div
      className="a2ui-slider flex flex-col gap-2"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {resolvedLabel && (
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">{resolvedLabel}</label>
          <span className="text-sm text-gray-600">{sliderValue}</span>
        </div>
      )}
      <input
        type="range"
        className="w-full accent-primary-600"
        min={min}
        max={max}
        value={sliderValue}
        onChange={(e) => setSliderValue(Number(e.target.value))}
      />
    </div>
  );
}
