import { Fragment, type ReactNode } from "react";

/**
 * Renders the small inline subset used by public pages: **bold** and `code`.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|`([^`]+)`/g;
  let cursor = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push(
        <Fragment key={key++}>{text.slice(cursor, match.index)}</Fragment>,
      );
    }
    if (match[1] !== undefined) {
      parts.push(<strong key={key++}>{match[1]}</strong>);
    } else {
      parts.push(<code key={key++}>{match[2]}</code>);
    }
    cursor = pattern.lastIndex;
  }
  if (cursor < text.length) {
    parts.push(<Fragment key={key++}>{text.slice(cursor)}</Fragment>);
  }
  return <>{parts}</>;
}
