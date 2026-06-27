"use client";

import { cn } from "@/lib/utils";

type Status = "available" | "busy" | "unavailable";

interface AvailabilityBadgeProps {
  status?: Status;
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  Status,
  { color: string; pulse: string; text: string }
> = {
  available: {
    color: "bg-emerald-500",
    pulse: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  busy: {
    color: "bg-amber-500",
    pulse: "bg-amber-500",
    text: "text-amber-600 dark:text-amber-400",
  },
  unavailable: {
    color: "bg-red-500",
    pulse: "bg-red-500",
    text: "text-red-600 dark:text-red-400",
  },
};

export function AvailabilityBadge({
  status = "available",
  label = "Open to opportunities",
  className,
}: AvailabilityBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
        "border border-zinc-200 dark:border-zinc-800",
        "bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm",
        "text-xs font-medium",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span
          className={cn("relative inline-flex rounded-full size-2", config.color)}
        />
      </span>
      <span className={cn("tracking-tight", config.text)}>{label}</span>
    </div>
  );
}
