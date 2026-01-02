import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

type ErrorType =
  | "generic"
  | "not_found"
  | "quota_exceeded"
  | "youtube_unauthorized"
  | "import_failed";

interface ErrorBannerProps {
  type?: ErrorType;
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
  children?: ReactNode;
}

const errorConfig: Record<
  ErrorType,
  { title: string; description: string; icon: string }
> = {
  generic: {
    title: "Something went wrong",
    description: "An unexpected error occurred. Please try again.",
    icon: "!",
  },
  not_found: {
    title: "Import not found",
    description: "This import doesn't exist or you don't have access to it.",
    icon: "?",
  },
  quota_exceeded: {
    title: "YouTube quota exceeded",
    description:
      "YouTube's daily API limit has been reached. Please try again tomorrow.",
    icon: "⏱",
  },
  youtube_unauthorized: {
    title: "YouTube not connected",
    description:
      "Connect your YouTube account to continue importing playlists.",
    icon: "⚡",
  },
  import_failed: {
    title: "Import failed",
    description:
      "The import couldn't be completed. Some tracks may have been processed.",
    icon: "✕",
  },
};

export function ErrorBanner({
  type = "generic",
  title,
  description,
  action,
  className,
  children,
}: ErrorBannerProps) {
  const config = errorConfig[type];
  const displayTitle = title || config.title;
  const displayDescription = description || config.description;

  return (
    <div
      className={cn(
        "bg-red-50 border border-red-200 rounded-lg p-4",
        className,
      )}
      role="alert"
    >
      <div className="flex gap-3">
        <div
          className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-medium"
          aria-hidden="true"
        >
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-red-800">{displayTitle}</h3>
          <p className="mt-1 text-sm text-red-700">{displayDescription}</p>
          {children && <div className="mt-2">{children}</div>}
          {action && (
            <div className="mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={action.onClick}
                className="border-red-300 text-red-700 hover:bg-red-100"
              >
                {action.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Convenience components for common error scenarios
export function QuotaExceededError() {
  return <ErrorBanner type="quota_exceeded" />;
}

export function YouTubeUnauthorizedError({
  onConnect,
}: {
  onConnect: () => void;
}) {
  return (
    <ErrorBanner
      type="youtube_unauthorized"
      action={{ label: "Connect YouTube", onClick: onConnect }}
    />
  );
}

export function ImportNotFoundError({ onGoBack }: { onGoBack: () => void }) {
  return (
    <ErrorBanner
      type="not_found"
      action={{ label: "Go Back", onClick: onGoBack }}
    />
  );
}

export function ImportFailedError() {
  return <ErrorBanner type="import_failed" />;
}
