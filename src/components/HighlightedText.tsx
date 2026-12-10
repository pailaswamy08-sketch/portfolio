import { Fragment } from 'react';

interface HighlightRule {
  phrase: string;
  className: string;
}

interface HighlightedTextProps {
  text: string;
  rules: readonly HighlightRule[];
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function HighlightedText({ text, rules }: HighlightedTextProps) {
  if (rules.length === 0) {
    return <>{text}</>;
  }

  const sortedRules = [...rules].sort(
    (a, b) => b.phrase.length - a.phrase.length
  );
  const pattern = new RegExp(
    `(${sortedRules.map((rule) => escapeRegExp(rule.phrase)).join('|')})`,
    'g'
  );
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        const match = sortedRules.find((rule) => rule.phrase === part);
        if (!match) {
          return <Fragment key={index}>{part}</Fragment>;
        }
        return (
          <span key={index} className={match.className}>
            {part}
          </span>
        );
      })}
    </>
  );
}
