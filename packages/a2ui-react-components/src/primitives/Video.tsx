/**
 * Video - Video player component.
 *
 * Displays a video player with controls.
 */

import { useResolvedString } from '@a2ui/react';

export interface VideoProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  url: string | { path: string };
}

export function Video({ id, url, dataContextPath, weight }: VideoProps) {
  const resolvedUrl = useResolvedString(url, dataContextPath);

  return (
    <video
      className="a2ui-video w-full rounded-lg"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
      src={resolvedUrl}
      controls
    />
  );
}
