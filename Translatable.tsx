import React, { useState } from 'react';
import { Languages } from 'lucide-react';

interface TranslatableProps {
  es: string;
  arm: string;
  className?: string;
  armClassName?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'div';
  showHintIcon?: boolean;
  stopPropagation?: boolean;
  onToggle?: (open: boolean) => void;
}

/**
 * Click-to-translate Spanish -> Eastern Armenian text primitive.
 * Shows only Spanish by default; clicking smoothly reveals the Eastern Armenian translation.
 */
export const Translatable: React.FC<TranslatableProps> = ({
  es,
  arm,
  className = '',
  armClassName = '',
  as = 'span',
  showHintIcon = false,
  stopPropagation = false,
  onToggle,
}) => {
  const [open, setOpen] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (stopPropagation) e.stopPropagation();
    const next = !open;
    setOpen(next);
    onToggle?.(next);
  };

  const Tag = as;

  return (
    <span className="inline-block max-w-full align-baseline">
      <Tag
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(e as unknown as React.MouseEvent);
          }
        }}
        title="Haz clic para ver la traducción al armenio"
        className={`cursor-pointer transition-colors duration-150 decoration-[#F5D78E]/55 underline-offset-4 hover:underline hover:decoration-dotted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5D78E] rounded-xs ${className}`}
      >
        {es}
        {showHintIcon && (
          <Languages
            className="inline-block ml-1.5 w-4 h-4 text-[#F5D78E]/80 align-middle shrink-0"
            aria-hidden="true"
          />
        )}
      </Tag>
      {open && (
        <span
          className={`block mt-1.5 font-armenian text-[0.95em] leading-relaxed text-[#F5D78E] font-normal ${armClassName}`}
        >
          {arm}
        </span>
      )}
    </span>
  );
};
