import React, { useState } from 'react';
import { ArrowBigUp, BadgeCheck, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_DEFAULTS } from '@/lib/icons';

export function UpvoteCard({
  title = 'Keiko IDE',
  tagline = 'Interactive code typing trainer built for developer muscle memory.',
  category = 'Developer Tools',
  verified = true,
  initialVotes = 128,
  upvoted: controlledUpvoted,
  onUpvote,
  disabled = false,
  icon: CardIcon = Code2,
  className,
}) {
  const [internalUpvoted, setInternalUpvoted] = useState(false);
  const isControlled = typeof controlledUpvoted === 'boolean';
  const isUpvoted = isControlled ? controlledUpvoted : internalUpvoted;
  const voteCount = initialVotes + (isUpvoted ? 1 : 0);

  const handleToggle = () => {
    if (disabled) return;
    const next = !isUpvoted;
    if (!isControlled) {
      setInternalUpvoted(next);
    }
    if (onUpvote) {
      onUpvote(next, initialVotes + (next ? 1 : 0));
    }
  };

  return (
    <article
      className={cn(
        'group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5',
        'rounded-xl bg-card text-card-foreground border border-border',
        'shadow-[var(--theme-shadow-md)] transition-all duration-[var(--theme-duration-base)] ease-[var(--theme-ease-standard)]',
        'hover:border-input motion-reduce:transition-none',
        className
      )}
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground border border-border"
          aria-hidden="true"
        >
          <CardIcon size={ICON_DEFAULTS.sizes.lg} strokeWidth={ICON_DEFAULTS.strokeWidth} />
        </div>

        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="font-display text-base font-semibold tracking-tight text-card-foreground truncate">
              {title}
            </h3>
            {verified && (
              <span
                className="inline-flex items-center text-[var(--theme-info)]"
                title="Verified AppBuildersPH Maker"
                aria-label="Verified"
              >
                <BadgeCheck size={ICON_DEFAULTS.sizes.sm} strokeWidth={ICON_DEFAULTS.strokeWidth} />
              </span>
            )}
            <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {category}
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {tagline}
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={disabled}
        aria-pressed={isUpvoted}
        aria-label={isUpvoted ? `Remove upvote for ${title}` : `Upvote ${title}`}
        onClick={handleToggle}
        className={cn(
          'inline-flex sm:flex-col items-center justify-center gap-1.5 sm:gap-0.5 min-w-[68px] px-3.5 py-2 rounded-lg border font-sans text-sm font-semibold tabular-nums select-none cursor-pointer shrink-0',
          'transition-all duration-[var(--theme-duration-fast)] ease-[var(--theme-ease-standard)]',
          'active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card',
          'disabled:pointer-events-none disabled:opacity-50',
          isUpvoted
            ? 'bg-primary text-primary-foreground border-primary shadow-sm hover:brightness-95'
            : 'bg-background text-foreground border-input hover:bg-accent hover:text-accent-foreground hover:border-ring'
        )}
      >
        <ArrowBigUp
          size={ICON_DEFAULTS.sizes.md}
          strokeWidth={ICON_DEFAULTS.strokeWidth}
          className={cn(isUpvoted && 'fill-current')}
          aria-hidden="true"
        />
        <span>{voteCount}</span>
      </button>
    </article>
  );
}

export default UpvoteCard;
