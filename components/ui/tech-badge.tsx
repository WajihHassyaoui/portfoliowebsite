import { cn } from "@/lib/utils";

interface TechBadgeProps {
  name: string;
  variant?: "default" | "outline" | "accent";
  size?: "sm" | "md";
  className?: string;
}

export function TechBadge({
  name,
  variant = "default",
  size = "sm",
  className,
}: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md font-mono font-medium tracking-tight",
        size === "sm" && "text-xs px-2 py-0.5",
        size === "md" && "text-sm px-2.5 py-1",
        variant === "default" &&
          "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
        variant === "outline" &&
          "border border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
        variant === "accent" &&
          "bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/20",
        className,
      )}
    >
      {name}
    </span>
  );
}
