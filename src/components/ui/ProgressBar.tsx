import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  label?: string;
  className?: string;
  /** Show processed count (e.g., "642 / 1000 tracks processed") */
  showCount?: boolean;
  processed?: number;
  total?: number;
  /** Status subtext (e.g., "Searching YouTube…") */
  statusText?: string;
}

export function ProgressBar({
  value,
  max = 100,
  showLabel = true,
  label,
  className,
  showCount = false,
  processed = 0,
  total = 0,
  statusText,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const isComplete = percentage >= 100;

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || showCount) && (
        <div className="flex justify-between items-center mb-3">
          <div className="flex flex-col gap-1">
            {label && (
              <span className="text-sm font-semibold text-stone-900 tracking-tight">
                {label}
              </span>
            )}
            {statusText && (
              <span className="text-xs font-medium text-stone-500">{statusText}</span>
            )}
          </div>
          {showCount && total > 0 && (
            <span className="text-sm font-semibold text-stone-700">
              {processed} / {total}
            </span>
          )}
          {!showCount && showLabel && (
            <span className="text-sm font-semibold text-stone-700">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        className="w-full bg-stone-100 rounded-full h-2 overflow-hidden shadow-inner"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out shadow-sm",
            isComplete 
              ? "bg-gradient-to-r from-emerald-500 to-green-600" 
              : "bg-gradient-to-r from-blue-500 to-blue-600"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
