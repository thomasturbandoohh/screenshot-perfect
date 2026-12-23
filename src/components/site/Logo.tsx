import { Link } from "@tanstack/react-router";

import { brand } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      aria-label={`${brand.name} — início`}
      className={cn("inline-flex flex-col leading-none", className)}
      {...(onClick ? { onClick } : {})}
    >
      <span className="font-display text-[1.45rem] font-medium uppercase tracking-[0.3em]">
        {brand.wordmark}
      </span>
      <span className="mt-1.5 text-[0.5625rem] font-medium uppercase tracking-[0.42em] opacity-75">
        {brand.tagline}
      </span>
    </Link>
  );
}
