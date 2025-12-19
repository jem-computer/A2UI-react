/**
 * Text - Text display component.
 *
 * Displays text with semantic HTML and optional Markdown rendering.
 */

import { useResolvedString } from '@a2ui/react';
import ReactMarkdown from 'react-markdown';

export interface TextProps {
  id: string;
  weight?: number;
  dataContextPath: string;
  text: string | { path: string };
  usageHint?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'caption' | 'body';
}

const usageHintMap = {
  h1: 'text-4xl font-bold',
  h2: 'text-3xl font-semibold',
  h3: 'text-2xl font-semibold',
  h4: 'text-xl font-medium',
  h5: 'text-lg font-medium',
  caption: 'text-sm text-gray-600',
  body: 'text-base',
};

export function Text({ id, text, usageHint = 'body', dataContextPath, weight }: TextProps) {
  const resolvedText = useResolvedString(text, dataContextPath);
  const className = `a2ui-text ${usageHintMap[usageHint] || usageHintMap.body}`;
  const style = weight ? { flexGrow: weight } : undefined;

  // Check if text contains Markdown syntax (basic heuristic)
  const hasMarkdown = /[*_#[\]`]/.test(resolvedText);

  if (usageHint === 'h1') {
    return (
      <h1 className={className} data-component-id={id} style={style}>
        {hasMarkdown ? <ReactMarkdown>{resolvedText}</ReactMarkdown> : resolvedText}
      </h1>
    );
  }

  if (usageHint === 'h2') {
    return (
      <h2 className={className} data-component-id={id} style={style}>
        {hasMarkdown ? <ReactMarkdown>{resolvedText}</ReactMarkdown> : resolvedText}
      </h2>
    );
  }

  if (usageHint === 'h3') {
    return (
      <h3 className={className} data-component-id={id} style={style}>
        {hasMarkdown ? <ReactMarkdown>{resolvedText}</ReactMarkdown> : resolvedText}
      </h3>
    );
  }

  if (usageHint === 'h4') {
    return (
      <h4 className={className} data-component-id={id} style={style}>
        {hasMarkdown ? <ReactMarkdown>{resolvedText}</ReactMarkdown> : resolvedText}
      </h4>
    );
  }

  if (usageHint === 'h5') {
    return (
      <h5 className={className} data-component-id={id} style={style}>
        {hasMarkdown ? <ReactMarkdown>{resolvedText}</ReactMarkdown> : resolvedText}
      </h5>
    );
  }

  return (
    <div className={className} data-component-id={id} style={style}>
      {hasMarkdown ? <ReactMarkdown>{resolvedText}</ReactMarkdown> : resolvedText}
    </div>
  );
}
