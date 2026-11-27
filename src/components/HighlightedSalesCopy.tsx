import type { FlaggedPhrase } from '../types/youshield';

interface HighlightedSalesCopyProps {
  text: string;
  flaggedPhrases: FlaggedPhrase[];
}

export function HighlightedSalesCopy({ text, flaggedPhrases }: HighlightedSalesCopyProps) {
  if (!flaggedPhrases || flaggedPhrases.length === 0) {
    return (
      <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-200">
        "{text}"
      </p>
    );
  }

  const escaped = flaggedPhrases
    .map((f) => f.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .filter(Boolean);

  if (escaped.length === 0) {
    return (
      <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-200">
        "{text}"
      </p>
    );
  }

  const splitRegex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(splitRegex);

  return (
    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-200">
      "
      {parts.map((part, idx) => {
        const matchedFlag = flaggedPhrases.find(
          (f) => f.text.toLowerCase() === part.toLowerCase()
        );
        if (matchedFlag) {
          const highlightClass =
            matchedFlag.severity === 'high'
              ? 'bg-rose-200/90 text-rose-950 border-b-2 border-rose-600 font-semibold px-1 rounded-sm'
              : 'bg-amber-200/90 text-amber-950 border-b-2 border-amber-500 font-semibold px-1 rounded-sm';
          return (
            <mark key={idx} className={highlightClass} title={matchedFlag.reason}>
              {part}
            </mark>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
      "
    </p>
  );
}