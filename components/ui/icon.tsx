import React from 'react';
import {
  IconUser,
  IconUserCircle,
  IconLock,
  IconReceipt,
  IconStar,
  IconCreditCard,
  IconCurrencyDollar,
  IconHeart,
  IconUsers,
  IconBell,
  IconMapPin,
  IconMail,
  IconLogout,
  IconChevronRight,
  IconAlertTriangle,
  IconBuilding,
  IconShoppingCart,
  IconMinus,
  IconPlus,
  IconX,
  IconGlassFull,
  IconShieldCheck,
  IconShoppingCartPlus,
  IconPhone,
  IconPalette,
  IconCheck,
  IconSearch,
} from '@tabler/icons-react-native';
import type { Icon as TablerIcon } from '@tabler/icons-react-native';

// Map SF Symbol names to Tabler Icons
const iconMap: Record<string, typeof TablerIcon> = {
  'person.crop.circle.fill': IconUserCircle,
  'person.fill': IconUser,
  'person.2.fill': IconUsers,
  'lock.fill': IconLock,
  'receipt.fill': IconReceipt,
  'star.fill': IconStar,
  'creditcard.fill': IconCreditCard,
  'dollarsign.circle.fill': IconCurrencyDollar,
  'heart.fill': IconHeart,
  'bell.fill': IconBell,
  'location.fill': IconMapPin,
  'mappin.circle.fill': IconMapPin,
  'envelope.fill': IconMail,
  'rectangle.portrait.and.arrow.right': IconLogout,
  'chevron.right': IconChevronRight,
  'exclamationmark.triangle': IconAlertTriangle,
  'storefront': IconBuilding,
  'cart': IconShoppingCart,
  'cart.fill.badge.plus': IconShoppingCartPlus,
  'minus': IconMinus,
  'plus': IconPlus,
  'x': IconX,
  'xmark.circle.fill': IconX,
  'wineglass': IconGlassFull,
  'checkmark.shield.fill': IconShieldCheck,
  'shield.check': IconShieldCheck,
  'checkmark': IconCheck,
  'phone.fill': IconPhone,
  'paint.palette': IconPalette,
  'magnifyingglass': IconSearch,
};

export type IconProps = {
  name: string;
  size?: number;
  color?: string;
  style?: any;
  weight?: string; // Ignored, kept for compatibility
};

export function Icon({ name, size = 24, color = '#000', style }: IconProps) {
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in iconMap`);
    return null;
  }

  return <IconComponent size={size} color={color} style={style} />;
}
