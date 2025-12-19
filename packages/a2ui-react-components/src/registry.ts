/**
 * Component Registry - Maps A2UI component names to React implementations.
 *
 * This registry is provided to A2UIProvider to enable dynamic component rendering.
 */

// Layout components
import { Row } from './layout/Row.js';
import { Column } from './layout/Column.js';
import { List } from './layout/List.js';
import { Card } from './layout/Card.js';
import { Tabs } from './layout/Tabs.js';
import { Divider } from './layout/Divider.js';
import { Modal } from './layout/Modal.js';

// Primitive components
import { Text } from './primitives/Text.js';
import { Image } from './primitives/Image.js';
import { Icon } from './primitives/Icon.js';
import { Video } from './primitives/Video.js';
import { AudioPlayer } from './primitives/AudioPlayer.js';

// Interactive components
import { Button } from './interactive/Button.js';
import { CheckBox } from './interactive/CheckBox.js';
import { TextField } from './interactive/TextField.js';
import { DateTimeInput } from './interactive/DateTimeInput.js';
import { ChoicePicker } from './interactive/ChoicePicker.js';
import { Slider } from './interactive/Slider.js';

// Re-export for convenience
export {
  Row,
  Column,
  List,
  Card,
  Tabs,
  Divider,
  Modal,
  Text,
  Image,
  Icon,
  Video,
  AudioPlayer,
  Button,
  CheckBox,
  TextField,
  DateTimeInput,
  ChoicePicker,
  Slider,
};

// Default component registry for A2UIProvider
export const defaultComponents = {
  // Layout
  Row,
  Column,
  List,
  Card,
  Tabs,
  Divider,
  Modal,
  // Primitives
  Text,
  Image,
  Icon,
  Video,
  AudioPlayer,
  // Interactive
  Button,
  CheckBox,
  TextField,
  DateTimeInput,
  ChoicePicker,
  Slider,
};

export type ComponentRegistry = typeof defaultComponents;
