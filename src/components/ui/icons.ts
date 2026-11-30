import {
  BadgeDollarSign,
  CalendarCheck,
  CalendarRange,
  Car,
  CircleCheck,
  CircleHelp,
  CircleSlash,
  Clock,
  Dog,
  Droplets,
  Fence,
  Flag,
  Info,
  Landmark,
  Layers,
  MapPin,
  Megaphone,
  Navigation,
  Ruler,
  ShieldCheck,
  Ticket,
  Trees,
  Users,
  type LucideIcon,
} from 'lucide-react';

/**
 * One glyph per idea, used everywhere that idea appears (DESIGN.md section 7, Icons).
 * If a page needs an icon for one of these, take it from here so the same thing never
 * shows two different pictures.
 */
export const ICONS = {
  // Features and amenities
  free: BadgeDollarSign,
  small: Dog,
  water: Droplets,
  shade: Trees,
  fenced: Fence,
  surface: Layers,
  parking: Car,
  size: Ruler,
  // Facts
  hours: Clock,
  address: MapPin,
  operator: Landmark,
  access: Users,
  permit: Ticket,
  directions: Navigation,
  // Trust and status
  verified: ShieldCheck,
  lastChecked: CalendarCheck,
  report: Flag,
  info: Info,
  open: CircleCheck,
  seasonal: CalendarRange,
  closed: CircleSlash,
  uncertain: CircleHelp,
  sponsor: Megaphone,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICONS;
