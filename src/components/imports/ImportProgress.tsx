"use client";

import { ImportStats } from "@/components/imports/ImportStats";
import { TrackList } from "@/components/imports/TrackList";
import { LoadingSpinner } from "@/components/layout/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { TrackItem } from "@/components/ui/TrackItem";
import { useImport } from "@/hooks/useImport";
import type { Track } from "@/types";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

interface ImportProgressProps {
  importId: string;
  onClose?: () => void;
}

export function ImportProgress({ importId, onClose }: ImportProgressProps) {
  const [lastUpdateDisplay, setLastUpdateDisplay] = useState<string | null>(
    null
  );

  const { data, loading, error, getLastUpdatedText } = useImport(importId);

  // Update the "last updated" display every second
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdateDisplay(getLastUpdatedText());
    }, 2000);
    return () => clearInterval(interval);
  }, [getLastUpdatedText]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="md" text="Loading..." />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6">
        <p className="text-sm text-stone-500 text-center">
          {error || "Failed to load import"}
        </p>
      </div>
    );
  }

  const tracks = data.tracks || [];
  const completedTracks = tracks.filter((t: Track) => t.status === "COMPLETED");
  const skippedTracks = tracks.filter((t: Track) => t.status === "SKIPPED");
  const failedTracks = tracks.filter((t: Track) => t.status === "FAILED");
  const processingTracks = tracks.filter(
    (t: Track) => t.status === "PROCESSING" || t.status === "PENDING"
  );

  // Calculate stats from tracks array (source of truth)
  const stats = {
    total: tracks.length || data.stats?.total || 0,
    completed: completedTracks.length,
    skipped: skippedTracks.length,
    failed: failedTracks.length,
  };

  const processed = stats.completed + stats.skipped + stats.failed;
  const isRunning = data.status === "RUNNING" || data.status === "PENDING";

  // Determine status text based on current state
  const getStatusText = () => {
    if (data.status === "PENDING") return "Waiting in queue…";
    if (data.status === "RUNNING") {
      const currentTrack = processingTracks.find(
        (t) => t.status === "PROCESSING"
      );
      if (currentTrack) {
        return `Processing: ${currentTrack.title} by ${currentTrack.artist}`;
      }
      if (processingTracks.length > 0) {
        return `Queued: ${processingTracks[0]?.title}`;
      }
      return "Processing tracks…";
    }
    if (data.status === "DONE") return "All tracks processed";
    if (data.status === "FAILED") return "Import stopped due to an error";
    return "";
  };

  // Default tab based on status
  const getDefaultTab = () => {
    if (isRunning && processingTracks.length > 0) return "processing";
    if (completedTracks.length > 0) return "imported";
    if (failedTracks.length > 0) return "failed";
    return "imported";
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
      {/* Header Info */}
      <div className="space-y-5">
        {/* Progress Bar */}
        <ProgressBar
          value={
            stats.total > 0 ? (processed / stats.total) * 100 : data.progress
          }
          showLabel
          label="Progress"
          showCount
          processed={processed}
          total={stats.total}
          statusText={isRunning ? getStatusText() : undefined}
        />

        {data.youtubePlaylistId && (
          <Button
            onClick={() =>
              window.open(
                `https://www.youtube.com/playlist?list=${data.youtubePlaylistId}`,
                "_blank"
              )
            }
            className="w-full h-12 font-medium border border-stone-200 bg-white hover:bg-stone-50 hover:border-stone-300 text-stone-900 shadow-sm hover:shadow-md transition-all duration-200 rounded-xl"
            variant="outline"
          >
            <span>View YouTube Playlist</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}

        {/* Stats */}
        <ImportStats stats={stats} />

        {/* Real-time indicator */}
        {isRunning && (
          <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-50/50 border border-blue-100/60">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-sm shadow-blue-500/50" />
            <p className="text-xs font-medium text-blue-700">
              {lastUpdateDisplay
                ? `Updated ${lastUpdateDisplay}`
                : "Live updates"}
            </p>
          </div>
        )}
      </div>

      {/* Track Breakdown */}
      {tracks.length > 0 && (
        <div className="space-y-4">
          <Tabs defaultValue={getDefaultTab()}>
            <TabsList className="mb-4">
              {isRunning && processingTracks.length > 0 && (
                <TabsTrigger value="processing" count={processingTracks.length}>
                  Processing
                </TabsTrigger>
              )}
              <TabsTrigger value="imported" count={completedTracks.length}>
                Imported
              </TabsTrigger>
              {skippedTracks.length > 0 && (
                <TabsTrigger value="skipped" count={skippedTracks.length}>
                  Skipped
                </TabsTrigger>
              )}
              {failedTracks.length > 0 && (
                <TabsTrigger value="failed" count={failedTracks.length}>
                  Failed
                </TabsTrigger>
              )}
            </TabsList>

            {isRunning && processingTracks.length > 0 && (
              <TabsContent value="processing" className="mt-0">
                <div className="mb-3 px-1">
                  <p className="text-xs font-medium text-stone-500">
                    {processingTracks.filter((t) => t.status === "PROCESSING")
                      .length > 0
                      ? "Currently processing tracks..."
                      : "Waiting to process..."}
                  </p>
                </div>
                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                  {processingTracks
                    .sort((a, b) => {
                      // Sort: PROCESSING first, then PENDING
                      if (
                        a.status === "PROCESSING" &&
                        b.status !== "PROCESSING"
                      )
                        return -1;
                      if (
                        a.status !== "PROCESSING" &&
                        b.status === "PROCESSING"
                      )
                        return 1;
                      return 0;
                    })
                    .map((track) => (
                      <TrackItem key={track.id} track={track} />
                    ))}
                </div>
              </TabsContent>
            )}

            <TabsContent value="imported" className="mt-0">
              <TrackList tracks={completedTracks} title="Imported" />
            </TabsContent>

            <TabsContent value="skipped" className="mt-0">
              <TrackList tracks={skippedTracks} title="Skipped" />
            </TabsContent>

            <TabsContent value="failed" className="mt-0">
              <TrackList tracks={failedTracks} title="Failed" />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
