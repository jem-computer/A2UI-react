/**
 * Component definitions for the A2UI standard catalog.
 * Based on /specification/0.9/json/standard_catalog_definition.json
 */

import { z } from 'zod';
import {
  actionSchema,
  booleanOrPathSchema,
  childrenPropertySchema,
  componentCommonSchema,
  numberOrPathSchema,
  stringArrayOrPathSchema,
  stringOrPathSchema,
} from './common.js';

// ===== Display Components =====

export const textComponentSchema = componentCommonSchema.extend({
  component: z.literal('Text'),
  text: stringOrPathSchema,
  usageHint: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'caption', 'body']).optional(),
});

export const imageComponentSchema = componentCommonSchema.extend({
  component: z.literal('Image'),
  url: stringOrPathSchema,
  fit: z.enum(['contain', 'cover', 'fill', 'none', 'scale-down']).optional(),
  usageHint: z
    .enum(['icon', 'avatar', 'smallFeature', 'mediumFeature', 'largeFeature', 'header'])
    .optional(),
});

// Icon names from the spec
const iconNames = z.enum([
  'accountCircle',
  'add',
  'arrowBack',
  'arrowForward',
  'attachFile',
  'calendarToday',
  'call',
  'camera',
  'check',
  'close',
  'delete',
  'download',
  'edit',
  'event',
  'error',
  'fastForward',
  'favorite',
  'favoriteOff',
  'folder',
  'help',
  'home',
  'info',
  'locationOn',
  'lock',
  'lockOpen',
  'mail',
  'menu',
  'moreVert',
  'moreHoriz',
  'notificationsOff',
  'notifications',
  'pause',
  'payment',
  'person',
  'phone',
  'photo',
  'play',
  'print',
  'refresh',
  'rewind',
  'search',
  'send',
  'settings',
  'share',
  'shoppingCart',
  'skipNext',
  'skipPrevious',
  'star',
  'starHalf',
  'starOff',
  'stop',
  'upload',
  'visibility',
  'visibilityOff',
  'volumeDown',
  'volumeMute',
  'volumeOff',
  'volumeUp',
  'warning',
]);

export const iconComponentSchema = componentCommonSchema.extend({
  component: z.literal('Icon'),
  name: z.union([iconNames, z.object({ path: z.string() })]),
});

export const videoComponentSchema = componentCommonSchema.extend({
  component: z.literal('Video'),
  url: stringOrPathSchema,
});

export const audioPlayerComponentSchema = componentCommonSchema.extend({
  component: z.literal('AudioPlayer'),
  url: stringOrPathSchema,
  description: stringOrPathSchema.optional(),
});

// ===== Layout Components =====

export const rowComponentSchema = componentCommonSchema.extend({
  component: z.literal('Row'),
  children: childrenPropertySchema,
  distribution: z
    .enum(['center', 'end', 'spaceAround', 'spaceBetween', 'spaceEvenly', 'start', 'stretch'])
    .optional(),
  alignment: z.enum(['start', 'center', 'end', 'stretch']).optional(),
});

export const columnComponentSchema = componentCommonSchema.extend({
  component: z.literal('Column'),
  children: childrenPropertySchema,
  distribution: z
    .enum(['start', 'center', 'end', 'spaceBetween', 'spaceAround', 'spaceEvenly', 'stretch'])
    .optional(),
  alignment: z.enum(['center', 'end', 'start', 'stretch']).optional(),
});

export const listComponentSchema = componentCommonSchema.extend({
  component: z.literal('List'),
  children: childrenPropertySchema,
  direction: z.enum(['vertical', 'horizontal']).optional(),
  alignment: z.enum(['start', 'center', 'end', 'stretch']).optional(),
});

export const cardComponentSchema = componentCommonSchema.extend({
  component: z.literal('Card'),
  child: z.string(),
});

export const tabItemSchema = z.object({
  title: stringOrPathSchema,
  child: z.string(),
});

export const tabsComponentSchema = componentCommonSchema.extend({
  component: z.literal('Tabs'),
  tabItems: z.array(tabItemSchema),
});

export const dividerComponentSchema = componentCommonSchema.extend({
  component: z.literal('Divider'),
  axis: z.enum(['horizontal', 'vertical']).optional(),
});

export const modalComponentSchema = componentCommonSchema.extend({
  component: z.literal('Modal'),
  entryPointChild: z.string(),
  contentChild: z.string(),
});

// ===== Interactive Components =====

export const buttonComponentSchema = componentCommonSchema.extend({
  component: z.literal('Button'),
  child: z.string(),
  primary: z.boolean().optional(),
  action: actionSchema,
});

export const checkBoxComponentSchema = componentCommonSchema.extend({
  component: z.literal('CheckBox'),
  label: stringOrPathSchema,
  value: booleanOrPathSchema,
});

export const textFieldComponentSchema = componentCommonSchema.extend({
  component: z.literal('TextField'),
  label: stringOrPathSchema,
  text: stringOrPathSchema.optional(),
  usageHint: z.enum(['longText', 'number', 'shortText', 'obscured']).optional(),
  validationRegexp: z.string().optional(),
});

export const dateTimeInputComponentSchema = componentCommonSchema.extend({
  component: z.literal('DateTimeInput'),
  value: stringOrPathSchema,
  enableDate: z.boolean().optional(),
  enableTime: z.boolean().optional(),
  outputFormat: z.string().optional(),
  label: stringOrPathSchema.optional(),
});

export const choiceOptionSchema = z.object({
  label: stringOrPathSchema,
  value: z.string(),
});

export const choicePickerComponentSchema = componentCommonSchema.extend({
  component: z.literal('ChoicePicker'),
  label: stringOrPathSchema,
  usageHint: z.enum(['multipleSelection', 'mutuallyExclusive']),
  options: z.array(choiceOptionSchema),
  value: stringArrayOrPathSchema,
});

export const sliderComponentSchema = componentCommonSchema.extend({
  component: z.literal('Slider'),
  label: stringOrPathSchema.optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  value: numberOrPathSchema,
});

// ===== Discriminated Union of All Components =====

export const componentSchema = z.discriminatedUnion('component', [
  textComponentSchema,
  imageComponentSchema,
  iconComponentSchema,
  videoComponentSchema,
  audioPlayerComponentSchema,
  rowComponentSchema,
  columnComponentSchema,
  listComponentSchema,
  cardComponentSchema,
  tabsComponentSchema,
  dividerComponentSchema,
  modalComponentSchema,
  buttonComponentSchema,
  checkBoxComponentSchema,
  textFieldComponentSchema,
  dateTimeInputComponentSchema,
  choicePickerComponentSchema,
  sliderComponentSchema,
]);

// ===== Type Exports =====

export type TextComponent = z.infer<typeof textComponentSchema>;
export type ImageComponent = z.infer<typeof imageComponentSchema>;
export type IconComponent = z.infer<typeof iconComponentSchema>;
export type VideoComponent = z.infer<typeof videoComponentSchema>;
export type AudioPlayerComponent = z.infer<typeof audioPlayerComponentSchema>;
export type RowComponent = z.infer<typeof rowComponentSchema>;
export type ColumnComponent = z.infer<typeof columnComponentSchema>;
export type ListComponent = z.infer<typeof listComponentSchema>;
export type CardComponent = z.infer<typeof cardComponentSchema>;
export type TabItem = z.infer<typeof tabItemSchema>;
export type TabsComponent = z.infer<typeof tabsComponentSchema>;
export type DividerComponent = z.infer<typeof dividerComponentSchema>;
export type ModalComponent = z.infer<typeof modalComponentSchema>;
export type ButtonComponent = z.infer<typeof buttonComponentSchema>;
export type CheckBoxComponent = z.infer<typeof checkBoxComponentSchema>;
export type TextFieldComponent = z.infer<typeof textFieldComponentSchema>;
export type DateTimeInputComponent = z.infer<typeof dateTimeInputComponentSchema>;
export type ChoiceOption = z.infer<typeof choiceOptionSchema>;
export type ChoicePickerComponent = z.infer<typeof choicePickerComponentSchema>;
export type SliderComponent = z.infer<typeof sliderComponentSchema>;

export type Component = z.infer<typeof componentSchema>;

// Type guard to check component type
export function isComponent(value: unknown): value is Component {
  return componentSchema.safeParse(value).success;
}
