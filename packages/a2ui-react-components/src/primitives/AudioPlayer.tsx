/**
 * AudioPlayer - Audio player component.
 *
 * Displays an audio player with controls and optional description.
 */

import { useResolvedString } from '@a2ui/react';

export interface AudioPlayerProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  url: string | { path: string };
  description?: string | { path: string };
}

export function AudioPlayer({ id, url, description, dataContextPath, weight }: AudioPlayerProps) {
  const resolvedUrl = useResolvedString(url, dataContextPath);
  // Always call hook - pass empty object as fallback when description is undefined
  const resolvedDescriptionFromPath = useResolvedString(
    description || { path: '' },
    dataContextPath,
  );
  const resolvedDescription = description ? resolvedDescriptionFromPath : undefined;

  return (
    <div
      className="a2ui-audio-player flex flex-col gap-2"
      data-component-id={id}
      style={weight ? { flexGrow: weight } : undefined}
    >
      {resolvedDescription && <p className="text-sm text-gray-700">{resolvedDescription}</p>}
      <audio className="w-full" src={resolvedUrl} controls />
    </div>
  );
}
