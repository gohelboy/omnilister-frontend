"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import {
  StatusBadge,
  type ImportStatusType,
} from "@/components/ui/StatusBadge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { NoImportsEmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/layout/LoadingSpinner";
import { useImport } from "@/hooks/useImport";
import { ImportStats } from "@/components/imports/ImportStats";
import { TrackList } from "@/components/imports/TrackList";
import type { Track } from "@/types";

export default function ImportPage() {
  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();
  const params = useParams();
  const importId = params.id as string;
  const [lastUpdateDisplay, setLastUpdateDisplay] = useState<string | null>(
    null
  );

  const { data, loading, error, getLastUpdatedText } = useImport(importId);

  // Update the "last updated" display every second
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdateDisplay(getLastUpdatedText());
    }, 1000);
    return () => clearInterval(interval);
  }, [getLastUpdatedText]);

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/");
    }
  }, [isSignedIn, isLoaded, router]);

  // Loading state
  if (loading || !isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <LoadingSpinner size="md" text="Loading..." />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="border-stone-200">
            <ErrorBanner
              type="generic"
              title="Failed to load import"
              description={error}
              action={{
                label: "Go back",
                onClick: () => router.push("/"),
              }}
            />
          </Card>
        </div>
      </div>
    );
  }

  // No data
  if (!data) {
    return (
      <div className="min-h-screen bg-white py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="border-stone-200">
            <ErrorBanner
              type="not_found"
              action={{
                label: "Go back",
                onClick: () => router.push("/"),
              }}
            />
          </Card>
        </div>
      </div>
    );
  }

  const stats = data.stats || {
    total: 0,
    completed: 0,
    skipped: 0,
    failed: 0,
  };

  const tracks = data.tracks || [];
  const completedTracks = tracks.filter((t: Track) => t.status === "COMPLETED");
  const skippedTracks = tracks.filter((t: Track) => t.status === "SKIPPED");
  const failedTracks = tracks.filter((t: Track) => t.status === "FAILED");
  const processingTracks = tracks.filter(
    (t: Track) => t.status === "PROCESSING" || t.status === "PENDING"
  );

  const processed = stats.completed + stats.skipped + stats.failed;
  const isRunning = data.status === "RUNNING" || data.status === "PENDING";
  const isComplete = data.status === "DONE";
  const isFailed = data.status === "FAILED";

  // Determine status text based on current state
  const getStatusText = () => {
    if (data.status === "PENDING") return "Waiting in queue…";
    if (data.status === "RUNNING") {
      if (processingTracks.length > 0) {
        return `Processing: ${processingTracks[0]?.title}`;
      }
      return "Processing tracks…";
    }
    if (data.status === "DONE") return "All tracks processed";
    if (data.status === "FAILED") return "Import stopped due to an error";
    return "";
  };

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Back Navigation */}
        <Button
          variant="ghost"
          onClick={() => router.push("/")}
          className="text-stone-500 hover:text-stone-900 -ml-2"
          size="sm"
        >
          ← Back
        </Button>

        {/* Import Summary Card */}
        <Card className="border-stone-200 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Import Progress</CardTitle>
                <p className="text-sm text-stone-500 mt-1">
                  {stats.total} tracks
                </p>
              </div>
              <StatusBadge status={data.status as ImportStatusType} />
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* Progress Bar */}
            <ProgressBar
              value={data.progress}
              showLabel
              label="Progress"
              showCount
              processed={processed}
              total={stats.total}
              statusText={isRunning ? getStatusText() : undefined}
            />

            {/* Stats */}
            <ImportStats stats={stats} />

            {/* Last Updated */}
            {lastUpdateDisplay && isRunning && (
              <p className="text-xs text-stone-400 text-center">
                Updated {lastUpdateDisplay}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Track Breakdown */}
        <Card className="border-stone-200 shadow-sm">
          <CardContent className="pt-6">
            {tracks.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm text-stone-500">No tracks yet</p>
              </div>
            ) : (
              <Tabs defaultValue="imported">
                <TabsList className="mb-4">
                  <TabsTrigger value="imported" count={completedTracks.length}>
                    Imported
                  </TabsTrigger>
                  <TabsTrigger value="skipped" count={skippedTracks.length}>
                    Skipped
                  </TabsTrigger>
                  <TabsTrigger value="failed" count={failedTracks.length}>
                    Failed
                  </TabsTrigger>
                </TabsList>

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
            )}
          </CardContent>

          {/* Actions */}
          {isComplete && data.youtubePlaylistId && (
            <CardFooter className="pt-4 border-t border-stone-200">
              <Button
                onClick={() =>
                  window.open(
                    `https://www.youtube.com/playlist?list=${data.youtubePlaylistId}`,
                    "_blank"
                  )
                }
                className="w-full sm:w-auto"
                variant="outline"
              >
                View YouTube Playlist →
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
