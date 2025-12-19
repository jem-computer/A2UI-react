/**
 * Icon - Icon display component.
 *
 * Displays an icon from the standard icon set.
 */

import { useResolvedString } from '@a2ui/react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  Calendar,
  CalendarDays,
  Camera,
  Check,
  CreditCard,
  Download,
  Edit,
  Eye,
  EyeOff,
  FastForward,
  Folder,
  Heart,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Info,
  Lock,
  Mail,
  MapPin,
  Menu,
  MoreHorizontal,
  MoreVertical,
  Paperclip,
  Pause,
  Phone,
  Play,
  Plus,
  Printer,
  RefreshCw,
  Rewind,
  Search,
  Send,
  Settings,
  Share2,
  ShoppingCart,
  SkipBack,
  SkipForward,
  Square,
  Star,
  StarHalf,
  Trash2,
  Unlock,
  Upload,
  User,
  UserCircle,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import React from 'react';

// Map A2UI icon names to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  accountCircle: UserCircle,
  add: Plus,
  arrowBack: ArrowLeft,
  arrowForward: ArrowRight,
  attachFile: Paperclip,
  calendarToday: Calendar,
  call: Phone,
  camera: Camera,
  check: Check,
  close: X,
  delete: Trash2,
  download: Download,
  edit: Edit,
  event: CalendarDays,
  error: AlertCircle,
  fastForward: FastForward,
  favorite: Heart,
  favoriteOff: Heart,
  folder: Folder,
  help: HelpCircle,
  home: Home,
  info: Info,
  locationOn: MapPin,
  lock: Lock,
  lockOpen: Unlock,
  mail: Mail,
  menu: Menu,
  moreVert: MoreVertical,
  moreHoriz: MoreHorizontal,
  notificationsOff: BellOff,
  notifications: Bell,
  pause: Pause,
  payment: CreditCard,
  person: User,
  phone: Phone,
  photo: ImageIcon,
  play: Play,
  print: Printer,
  refresh: RefreshCw,
  rewind: Rewind,
  search: Search,
  send: Send,
  settings: Settings,
  share: Share2,
  shoppingCart: ShoppingCart,
  skipNext: SkipForward,
  skipPrevious: SkipBack,
  star: Star,
  starHalf: StarHalf,
  starOff: Square,
  stop: Square,
  upload: Upload,
  visibility: Eye,
  visibilityOff: EyeOff,
  volumeDown: Volume1,
  volumeMute: VolumeX,
  volumeOff: VolumeX,
  volumeUp: Volume2,
  warning: AlertTriangle,
};

export interface IconProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  name: string | { path: string };
}

export function Icon({ id, name, dataContextPath, weight }: IconProps) {
  // Always call hook - pass empty string as fallback for string names
  const resolvedFromPath = useResolvedString(
    typeof name === 'string' ? { path: '' } : name,
    dataContextPath,
  );
  const resolvedName = typeof name === 'string' ? name : resolvedFromPath;

  const IconComponent = iconMap[resolvedName];

  if (!IconComponent) {
    return (
      <div
        className="a2ui-icon h-6 w-6 text-gray-400"
        data-component-id={id}
        style={weight ? { flexGrow: weight } : undefined}
        title={`Unknown icon: ${resolvedName}`}
      >
        ?
      </div>
    );
  }

  // Wrap in div when weight is provided, since Lucide icons don't accept style prop
  if (weight) {
    return (
      <div data-component-id={id} style={{ flexGrow: weight }}>
        <IconComponent className="a2ui-icon h-6 w-6" />
      </div>
    );
  }

  return <IconComponent className="a2ui-icon h-6 w-6" data-component-id={id} />;
}
