import type { ReactNode } from "react";
import { Music, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className,
      )}
    >
      {icon && (
        <div className="mb-4 text-stone-400" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="text-base font-medium text-stone-900 mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-stone-500 max-w-sm mb-4">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

// Pre-defined empty states for common scenarios
export function NoImportsEmptyState() {
  return (
    <EmptyState
      icon={<Music className="w-12 h-12" />}
      title="No tracks yet"
      description="Tracks will appear here as they're processed."
    />
  );
}

export function NoTracksInCategoryEmptyState({
  category,
}: {
  category: string;
}) {
  return (
    <EmptyState
      icon={<FileText className="w-10 h-10" />}
      title={`No ${category.toLowerCase()} tracks`}
      description={`There are no ${category.toLowerCase()} tracks in this import.`}
    />
  );
}
