import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}

interface SectionHeadingProps {
  title: string;
  accentWord?: string;
  description?: string;
  rightSlot?: ReactNode;
}

export function SectionHeading({
  title,
  accentWord,
  description,
  rightSlot,
}: SectionHeadingProps) {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-emerald-400">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {renderTitle()}
        </h2>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
