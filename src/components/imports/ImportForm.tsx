"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateImport } from "@/hooks/useCreateImport";
import { useYouTubeAuth } from "@/hooks/useYouTubeAuth";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Link2,
  Loader2,
  Music,
  Play,
  Sparkles,
  Youtube,
  X,
} from "lucide-react";
import { type FormEvent, useCallback, useState } from "react";

// Spotify playlist URL pattern
const SPOTIFY_URL_PATTERN =
  /^https?:\/\/(open\.)?spotify\.com\/(playlist|user\/[^/]+\/playlist)\/[a-zA-Z0-9]+/;

interface ImportFormProps {
  onImportCreated?: (importId: string) => void;
}

export function ImportForm({ onImportCreated }: ImportFormProps) {
  const { connect, connecting } = useYouTubeAuth();
  const createImport = useCreateImport();
  const [spotifyUrl, setSpotifyUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const validateUrl = useCallback((url: string): boolean => {
    if (!url.trim()) {
      return false;
    }
    if (!SPOTIFY_URL_PATTERN.test(url.trim())) {
      return false;
    }
    return true;
  }, []);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSpotifyUrl(value);
  };

  const isValidUrl =
    spotifyUrl.trim() && SPOTIFY_URL_PATTERN.test(spotifyUrl.trim());

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null); // Clear previous errors

    if (!validateUrl(spotifyUrl)) {
      return;
    }

    createImport.mutate(spotifyUrl.trim(), {
      onSuccess: (response) => {
        if (onImportCreated && response?.data?.id) {
          // Open drawer immediately with the import ID
          onImportCreated(response.data.id);
        }
        setSpotifyUrl(""); // Clear the form
        setError(null); // Clear any errors
      },
      onError: (err: any) => {
        console.error("Failed to create import:", err);

        // Extract error message from axios response
        let errorMessage = "Failed to create import. Please try again.";

        if (err?.response?.data?.error) {
          errorMessage = err.response.data.error;
        } else if (err?.message) {
          errorMessage = err.message;
        }

        setError(errorMessage);
      },
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* YouTube Connection Section */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-50 via-white to-white p-4 sm:p-6 border border-red-100/50 shadow-sm"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative space-y-4">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-lg shrink-0">
              <Youtube className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0 pt-0.5 sm:pt-1">
              <h2 className="text-base sm:text-lg font-bold text-stone-900 mb-1 sm:mb-1.5">
                Connect YouTube
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Authorize Omnilister to create playlists on your YouTube
                account.
              </p>
            </div>
          </div>

          <Button
            onClick={connect}
            disabled={connecting}
            variant="outline"
            size="lg"
            className="w-full gap-2 sm:gap-2.5 h-11 sm:h-12 text-sm sm:text-base font-semibold border-2 border-red-200 bg-white hover:bg-red-50 hover:border-red-300 text-red-700 hover:text-red-800 transition-all shadow-sm hover:shadow-md"
          >
            {connecting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Youtube className="w-5 h-5" />
                Connect YouTube Account
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </motion.section>

      {/* Import Section */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-50 via-white to-white p-4 sm:p-6 border border-green-100/50 shadow-sm"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative space-y-4 sm:space-y-5">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shrink-0">
              <Music className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0 pt-0.5 sm:pt-1">
              <h2 className="text-base sm:text-lg font-bold text-stone-900 mb-1 sm:mb-1.5">
                Import Playlist
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Paste your Spotify playlist URL below to start the conversion.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-red-50 border border-red-200/60"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-red-900 mb-1">
                    Import Failed
                  </p>
                  <p className="text-xs sm:text-sm text-red-700 leading-relaxed">
                    {error}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="shrink-0 p-1 hover:bg-red-100 rounded transition-colors"
                  aria-label="Dismiss error"
                >
                  <X className="w-4 h-4 text-red-600" />
                </button>
              </motion.div>
            )}

            <div className="relative group">
              <Link2 className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-stone-400 group-focus-within:text-green-600 transition-colors pointer-events-none z-10" />
              <Input
                name="spotify-url"
                type="url"
                value={spotifyUrl}
                onChange={handleUrlChange}
                placeholder="https://open.spotify.com/playlist/..."
                disabled={createImport.isPending}
                className="pl-10 sm:pl-12 h-12 sm:h-14 text-sm sm:text-base border-2 focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all"
              />
            </div>

            <Button
              type="submit"
              disabled={createImport.isPending || !isValidUrl}
              className="w-full h-12 sm:h-14 text-sm sm:text-base font-semibold bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 hover:from-green-700 hover:via-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all gap-2 sm:gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
              size="lg"
            >
              {createImport.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  <span className="hidden sm:inline">Starting Import...</span>
                  <span className="sm:hidden">Starting...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Start Import</span>
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </>
              )}
            </Button>
          </form>

          {/* Expectation Notice */}
          <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-stone-50 to-stone-100/50 border border-stone-200/50">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0 animate-pulse" />
            <p className="text-xs text-stone-600 leading-relaxed">
              <span className="font-semibold">Note:</span> Large playlists are
              imported in the background and may take a few minutes to complete.
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
