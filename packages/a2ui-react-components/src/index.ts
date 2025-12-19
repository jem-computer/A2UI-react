/**
 * @a2ui/react-components
 *
 * Default implementation of all 17 A2UI standard components with Tailwind CSS styling.
 *
 * This package provides production-ready components that can be used with @a2ui/react's
 * A2UIProvider. You can also import individual components to create custom registries.
 */

export type { ButtonProps } from './interactive/Button.js';
export type { CheckBoxProps } from './interactive/CheckBox.js';
export type { ChoiceOption, ChoicePickerProps } from './interactive/ChoicePicker.js';
export type { DateTimeInputProps } from './interactive/DateTimeInput.js';
export type { SliderProps } from './interactive/Slider.js';
export type { TextFieldProps } from './interactive/TextField.js';
export type { CardProps } from './layout/Card.js';
export type { ColumnProps } from './layout/Column.js';
export type { DividerProps } from './layout/Divider.js';
export type { ListProps } from './layout/List.js';
export type { ModalProps } from './layout/Modal.js';
// Re-export types from individual components for convenience
export type { RowProps } from './layout/Row.js';
export type { TabItem, TabsProps } from './layout/Tabs.js';
export type { AudioPlayerProps } from './primitives/AudioPlayer.js';
export type { IconProps } from './primitives/Icon.js';
export type { ImageProps } from './primitives/Image.js';
export type { TextProps } from './primitives/Text.js';
export type { VideoProps } from './primitives/Video.js';
// Export everything from registry (all components + defaultComponents object)
export * from './registry.js';
