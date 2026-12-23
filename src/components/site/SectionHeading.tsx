import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "reveal max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow", tone === "light" && "text-champagne")}>{eyebrow}</p>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-balance text-[2.1rem] leading-[1.08] sm:text-5xl",
          tone === "light" ? "text-ivory" : "text-foreground",
        )}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={cn(
          "mt-6 block h-px w-14",
          tone === "light" ? "bg-champagne/60" : "bg-taupe",
          align === "center" && "mx-auto",
        )}
      />
      {description ? (
        <p
          className={cn(
            "mt-6 text-pretty text-[0.95rem] leading-7",
            tone === "light" ? "text-ivory/80" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
