import { NoTracksInCategoryEmptyState } from "@/components/ui/EmptyState";
import { TrackItem } from "@/components/ui/TrackItem";
import type { Track } from "@/types";

interface TrackListProps {
  tracks: Track[];
  title: string;
  showEmptyState?: boolean;
}

export function TrackList({
  tracks,
  title,
  showEmptyState = true,
}: TrackListProps) {
  if (tracks.length === 0) {
    if (!showEmptyState) return null;
    return (
      <div className="py-12 text-center">
        <p className="text-sm text-stone-500">
          No {title.toLowerCase()} tracks
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      {tracks.map((track) => (
        <TrackItem key={track.id} track={track} />
      ))}
    </div>
  );
}
