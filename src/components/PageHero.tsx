import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

interface PageHeroProps {
  /** Small pill above the title, e.g. "Admin Dashboard". */
  badge: ReactNode;
  /** Icon or element shown in the pill instead of the pulsing dot. */
  badgeIcon?: ReactNode;
  title: ReactNode;
  description: ReactNode;
  /** Large decorative icon/image on the right (hidden on small screens). */
  visual?: ReactNode;
  className?: string;
}

/** The gradient welcome banner at the top of each signed-in page. */
export default function PageHero({
  badge,
  badgeIcon,
  title,
  description,
  visual,
  className,
}: PageHeroProps) {
  return (
    <div
      className={cn(
        "relative z-10 mb-8 flex items-center justify-between gap-6 overflow-hidden rounded-2xl border border-primary/20 bg-linear-to-br from-primary/10 via-primary/5 to-background p-5 sm:mb-12 sm:rounded-3xl sm:p-8",
        className
      )}
    >
      <div className="min-w-0 space-y-3 sm:space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1">
          {badgeIcon ?? <span className="size-2 animate-pulse rounded-full bg-primary" />}
          <span className="text-xs font-medium text-primary sm:text-sm">{badge}</span>
        </div>
        <div>
          <h1 className="mb-2 text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
        </div>
      </div>

      {visual && (
        <div className="hidden size-28 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/10 lg:flex xl:size-32">
          {visual}
        </div>
      )}
    </div>
  );
}
