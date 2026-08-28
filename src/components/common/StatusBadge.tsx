import React from "react";
import { StockStatus } from "@/lib/types";
import { getStatusBadgeConfig, cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: StockStatus;
  className?: string;
  showDot?: boolean;
}

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = getStatusBadgeConfig(status);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border transition-colors shadow-xs",
        config.badgeClass,
        className
      )}
    >
      {showDot && <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", config.dotClass)} />}
      {config.label}
    </span>
  );
}
