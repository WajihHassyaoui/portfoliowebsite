import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[minmax(120px,auto)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  span?: "full" | "half" | "one-third" | "two-thirds" | "auto";
  rowSpan?: 1 | 2;
  hover?: boolean;
}

export function BentoCard({
  children,
  className,
  span = "auto",
  rowSpan = 1,
  hover = true,
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-lg border border-zinc-200 dark:border-zinc-800",
        "bg-white dark:bg-zinc-900/60",
        "overflow-hidden surface-depth",
        hover &&
          "transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/45 hover:shadow-[0_18px_45px_-28px_var(--accent)]",
        span === "full" && "col-span-full",
        span === "half" && "sm:col-span-1 lg:col-span-1",
        span === "two-thirds" && "sm:col-span-2",
        span === "one-third" && "col-span-1",
        rowSpan === 2 && "row-span-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
