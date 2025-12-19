/**
 * Image - Image display component.
 *
 * Displays an image with fit and sizing options.
 */

import { useResolvedString } from '@a2ui/react';

export interface ImageProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  url: string | { path: string };
  fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  usageHint?: 'icon' | 'avatar' | 'smallFeature' | 'mediumFeature' | 'largeFeature' | 'header';
}

const fitMap = {
  contain: 'object-contain',
  cover: 'object-cover',
  fill: 'object-fill',
  none: 'object-none',
  'scale-down': 'object-scale-down',
};

const sizeMap = {
  icon: 'h-6 w-6',
  avatar: 'h-12 w-12 rounded-full',
  smallFeature: 'h-32 w-32',
  mediumFeature: 'h-48 w-48',
  largeFeature: 'h-64 w-full',
  header: 'h-48 w-full',
};

export function Image({ id, url, fit = 'cover', usageHint, dataContextPath, weight }: ImageProps) {
  const resolvedUrl = useResolvedString(url, dataContextPath);

  const fitClass = fitMap[fit] || fitMap.cover;
  const sizeClass = usageHint ? sizeMap[usageHint] : '';

  return (
    <img
      src={resolvedUrl}
      alt=""
      className={`a2ui-image ${fitClass} ${sizeClass}`}
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    />
  );
}
