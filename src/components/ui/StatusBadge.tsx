import { cn } from "@/lib/utils";

export type ImportStatusType = "PENDING" | "RUNNING" | "DONE" | "FAILED";

interface StatusBadgeProps {
  status: ImportStatusType;
  className?: string;
}

const statusConfig: Record<
  ImportStatusType,
  { label: string; className: string; icon: string }
> = {
  PENDING: {
    label: "Queued",
    className: "bg-stone-100 text-stone-700 border-stone-200",
    icon: "○",
  },
  RUNNING: {
    label: "Running",
    className: "bg-blue-50 text-blue-700 border-blue-200",
    icon: "◐",
  },
  DONE: {
    label: "Completed",
    className: "bg-green-50 text-green-700 border-green-200",
    icon: "●",
  },
  FAILED: {
    label: "Failed",
    className: "bg-red-50 text-red-700 border-red-200",
    icon: "✕",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.PENDING;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border shadow-sm",
        config.className,
        className
      )}
      role="status"
      aria-label={`Status: ${config.label}`}
    >
      <span aria-hidden="true" className="text-[10px] leading-none">
        {config.icon}
      </span>
      {config.label}
    </span>
  );
}
