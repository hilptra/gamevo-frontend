'use client';

import { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { GameThumbnail } from '@/features/catalog/components/game-thumbnail';
import { usePrefetchGameDetail } from '@/features/catalog/hooks/use-catalog';
import type { Game } from '@/types';

const PREFETCH_HOVER_INTENT_MS = 80;

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const prefetchGameDetail = usePrefetchGameDetail();
  const hoverTimerRef = useRef<number | null>(null);

  const cancelPendingPrefetch = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => cancelPendingPrefetch, [cancelPendingPrefetch]);

  const scheduleHoverPrefetch = (pointerType: string) => {
    if (pointerType === 'touch') {
      return;
    }

    cancelPendingPrefetch();
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      prefetchGameDetail(game.slug);
    }, PREFETCH_HOVER_INTENT_MS);
  };

  const handleFocusPrefetch = () => {
    cancelPendingPrefetch();
    prefetchGameDetail(game.slug);
  };

  const platformSummary =
    game.platforms && game.platforms.length > 0
      ? game.platforms.map((platform) => platform.name).join(' · ')
      : null;

  const primaryGenre = game.genres?.[0]?.name ?? null;

  return (
    <Link
      href={`/games/${encodeURIComponent(game.slug)}`}
      onPointerEnter={(event) => scheduleHoverPrefetch(event.pointerType)}
      onPointerLeave={cancelPendingPrefetch}
      onFocus={handleFocusPrefetch}
      className="group block min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-all hover:-translate-y-0.5 hover:border-indigo-400/60 hover:bg-surface-elevated hover:shadow-[0_12px_28px_-10px_rgba(99,102,241,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:rounded-2xl"
    >
      <article className="flex h-full flex-col">
        <div className="relative aspect-square w-full overflow-hidden border-b border-border/70 bg-background">
          <GameThumbnail
            name={game.name}
            thumbnail={game.thumbnail}
            sizes="(max-width: 1279px) 33vw, 25vw"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between p-2 sm:p-4 lg:p-5">
          <div className="min-w-0">
            <h3 className="line-clamp-2 wrap-break-word text-xs font-bold leading-snug text-foreground transition-colors group-hover:text-cyan-300 sm:text-base">
              {game.name}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-[10px] text-muted-foreground sm:mt-1 sm:text-xs">
              {platformSummary ?? (game.requires_server_id ? 'User ID & Server ID' : 'User ID')}
            </p>
          </div>

          <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-border/80 pt-2 sm:mt-4 sm:gap-2 sm:pt-3">
            <span className="inline-flex w-fit items-center gap-0.5 rounded-md bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 transition-colors group-hover:bg-indigo-500/25 group-hover:text-cyan-300 sm:gap-1 sm:rounded-lg sm:px-2.5 sm:py-1 sm:text-xs">
              <span>Top Up</span>
              <ChevronRight
                className="h-3 w-3 transition-transform group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5"
                aria-hidden="true"
              />
            </span>

            {primaryGenre && (
              <span className="hidden truncate text-[11px] font-medium text-muted-foreground sm:inline-block">
                {primaryGenre}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
