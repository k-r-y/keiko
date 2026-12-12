import React from 'react';
import { ActionButton } from '@/components/ui/action-button';
import { UpvoteCard } from '@/components/ui/upvote-card';

export default function appbuildersphThemeShowcase() {
  return (
    <main className="min-h-full w-full overflow-y-auto bg-background p-6 sm:p-8 text-foreground select-text">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            AppBuildersPH Design System
          </p>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            AppBuildersPH Theme Preview
          </h1>
          <p className="text-sm text-muted-foreground">
            Light-mint directory canvas, emerald CTAs, verified badge blue, and soft squircle cards.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Action Button</h2>
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton />
            <ActionButton variant="secondary">Browse Directory</ActionButton>
            <ActionButton variant="accent">Featured</ActionButton>
            <ActionButton variant="outline">Documentation</ActionButton>
            <ActionButton variant="destructive" showIcon={false}>Remove</ActionButton>
            <ActionButton disabled>Disabled</ActionButton>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Upvote Card</h2>
          <div className="space-y-3">
            <UpvoteCard />
            <UpvoteCard
              title="AppBuildersPH Directory"
              tagline="Curated showcase of Filipino-built web, mobile, and AI products."
              category="Community"
              initialVotes={256}
              verified={true}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
