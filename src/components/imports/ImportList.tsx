"use client";

import { Button } from "@/components/ui/button";
import {
  StatusBadge,
  type ImportStatusType,
} from "@/components/ui/StatusBadge";
import { LoadingSpinner } from "@/components/layout/LoadingSpinner";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/nextjs";
import { importsApi, type ImportListItem } from "@/lib/api";
import { Clock, Music, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return "just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

interface ImportListProps {
  onSelectImport: (importId: string) => void;
}

export function ImportList({ onSelectImport }: ImportListProps) {
  const { getToken } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["imports"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not authenticated");
      const response = await importsApi.getAll(token);
      return response.data;
    },
    refetchInterval: 5000, // Refetch every 5 seconds
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="md" text="Loading imports..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <p className="text-sm text-stone-500 text-center">
          Failed to load imports
        </p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-6 text-center">
        <Music className="w-12 h-12 text-stone-300 mx-auto mb-3" />
        <p className="text-sm font-medium text-stone-600 mb-1">
          No imports yet
        </p>
        <p className="text-xs text-stone-500">
          Start by importing a Spotify playlist
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {data.map((importItem) => (
        <button
          key={importItem.id}
          onClick={(e) => {
            // Only trigger click if not selecting text
            const selection = window.getSelection();
            if (selection && selection.toString().length > 0) {
              e.preventDefault();
              return;
            }
            onSelectImport(importItem.id);
          }}
          onMouseDown={(e) => {
            // Allow text selection by not preventing default on mousedown
            const target = e.target as HTMLElement;
            // Only prevent if clicking on non-text elements
            if (target.tagName === 'BUTTON' || target.closest('button')) {
              return;
            }
          }}
          className="w-full text-left p-5 sm:p-6 rounded-xl border border-stone-200/80 bg-white hover:border-stone-300 hover:bg-stone-50/50 hover:shadow-md transition-all duration-200 group active:scale-[0.98] shadow-sm"
          style={{ userSelect: 'text' } as React.CSSProperties}
        >
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center flex-wrap gap-2 mb-3">
                <StatusBadge status={importItem.status as ImportStatusType} />
                <span className="text-xs text-stone-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTimeAgo(new Date(importItem.createdAt))}
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5 text-green-700 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{importItem.stats.completed}</span>
                    <span className="text-stone-500 font-normal">
                      completed
                    </span>
                  </div>
                  {importItem.stats.skipped > 0 && (
                    <div className="flex items-center gap-1.5 text-amber-700">
                      <AlertCircle className="w-4 h-4" />
                      <span>{importItem.stats.skipped}</span>
                      <span className="text-stone-500 font-normal">
                        skipped
                      </span>
                    </div>
                  )}
                  {importItem.stats.failed > 0 && (
                    <div className="flex items-center gap-1.5 text-red-700">
                      <XCircle className="w-4 h-4" />
                      <span>{importItem.stats.failed}</span>
                      <span className="text-stone-500 font-normal">failed</span>
                    </div>
                  )}
                  <span className="text-stone-600 font-medium">
                    {importItem.stats.total} total
                  </span>
                </div>

                {importItem.status === "RUNNING" && (
                  <div className="space-y-1.5">
                    <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-300"
                        style={{ width: `${importItem.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-stone-500">
                      {importItem.progress}% complete
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
