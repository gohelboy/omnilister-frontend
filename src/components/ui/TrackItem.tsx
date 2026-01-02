import { cn } from "@/lib/utils";
import { Track } from "@/types";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Loader2,
  Minus,
  XCircle,
  Youtube,
} from "lucide-react";

interface TrackItemProps {
  track: Track;
  showStatus?: boolean;
}

const statusConfig = {
  COMPLETED: {
    bg: "bg-white",
    border: "border-stone-200",
    icon: CheckCircle2,
    iconColor: "text-green-600",
    label: "Imported",
  },
  SKIPPED: {
    bg: "bg-amber-50/50",
    border: "border-amber-100",
    icon: Minus,
    iconColor: "text-amber-600",
    label: "Skipped",
  },
  FAILED: {
    bg: "bg-red-50/50",
    border: "border-red-100",
    icon: XCircle,
    iconColor: "text-red-600",
    label: "Failed",
  },
  PROCESSING: {
    bg: "bg-blue-50/50",
    border: "border-blue-100",
    icon: Loader2,
    iconColor: "text-blue-600",
    label: "Processing",
  },
  PENDING: {
    bg: "bg-stone-50",
    border: "border-stone-200",
    icon: Circle,
    iconColor: "text-stone-400",
    label: "Pending",
  },
};

export function TrackItem({ track, showStatus = false }: TrackItemProps) {
  const config = statusConfig[track.status] || statusConfig.PENDING;
  const IconComponent = config.icon;
  const isProcessing = track.status === "PROCESSING";

  return (
    <motion.div
      initial={{ opacity: 0, y: 2 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 hover:shadow-sm",
        config.bg,
        config.border
      )}
    >
      {/* Status icon */}
      <span className={cn("shrink-0", config.iconColor)} aria-hidden="true">
        <IconComponent
          className={cn("w-4 h-4", isProcessing && "animate-spin")}
        />
      </span>

      {/* Track info */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-stone-900 truncate leading-tight">
          {track.title}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-stone-500 mt-1">
          <span className="truncate">{track.artist}</span>
          {track.errorMessage && (
            <>
              <span className="text-stone-300">·</span>
              <span className="text-amber-600 truncate text-[11px] font-medium">
                {track.errorMessage}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Status label for accessibility */}
      {showStatus && <span className="sr-only">Status: {config.label}</span>}

      {/* YouTube link */}
      {track.youtubeVideoId && (
        <a
          href={`https://www.youtube.com/watch?v=${track.youtubeVideoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 p-1 text-stone-400 hover:text-red-600 transition-colors rounded"
          aria-label={`Watch ${track.title} on YouTube`}
        >
          <Youtube className="w-4 h-4" />
        </a>
      )}
    </motion.div>
  );
}
