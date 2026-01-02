"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateImport } from "@/hooks/useCreateImport";
import { useYouTubeAuth, useYouTubeProfile } from "@/hooks/useYouTubeAuth";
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
  const { profile: youtubeProfile, isConnected: isYouTubeConnected } =
    useYouTubeProfile();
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
    <div className="space-y-8 sm:space-y-10 p-6 sm:p-8">
      {/* YouTube Connection Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl bg-white border border-stone-200/80 shadow-[0_1px_3px_0_rgb(0,0,0,0.1),0_1px_2px_-1px_rgb(0,0,0,0.1)] hover:shadow-[0_4px_6px_-1px_rgb(0,0,0,0.1),0_2px_4px_-2px_rgb(0,0,0,0.1)] transition-all duration-300"
      >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-50/30 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-100/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="relative p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl blur-sm opacity-50" />
              <div className="relative p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 shadow-lg shadow-red-500/20">
                <Youtube className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0 pt-1">
              <h2 className="text-lg sm:text-xl font-semibold text-stone-900 mb-2 tracking-tight">
                Connect YouTube
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {isYouTubeConnected && youtubeProfile?.title
                  ? `Connected as: ${youtubeProfile.title}`
                  : "Authorize Omnilister to create playlists on your YouTube account."}
              </p>
            </div>
          </div>

          {!isYouTubeConnected && (
            <Button
              onClick={connect}
              disabled={connecting}
              variant="outline"
              size="lg"
              className="w-full gap-2.5 h-12 sm:h-14 text-sm sm:text-base font-medium border border-stone-200 bg-white hover:bg-stone-50 hover:border-stone-300 text-stone-900 transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              {connecting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <Youtube className="w-5 h-5 text-red-600" />
                  <span>Connect YouTube Account</span>
                  <ArrowRight className="w-4 h-4 text-stone-400" />
                </>
              )}
            </Button>
          )}
        </div>
      </motion.section>

      {/* Import Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl bg-white border border-stone-200/80 shadow-[0_1px_3px_0_rgb(0,0,0,0.1),0_1px_2px_-1px_rgb(0,0,0,0.1)] hover:shadow-[0_4px_6px_-1px_rgb(0,0,0,0.1),0_2px_4px_-2px_rgb(0,0,0,0.1)] transition-all duration-300"
      >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="relative p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl blur-sm opacity-50" />
              <div className="relative p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/20">
                <Music className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0 pt-1">
              <h2 className="text-lg sm:text-xl font-semibold text-stone-900 mb-2 tracking-tight">
                Import Playlist
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Paste your Spotify playlist URL below to start the conversion.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-red-50/80 border border-red-200/60 backdrop-blur-sm"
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
                  className="shrink-0 p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                  aria-label="Dismiss error"
                >
                  <X className="w-4 h-4 text-red-600" />
                </button>
              </motion.div>
            )}

            <div className="relative group">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400 group-focus-within:text-emerald-600 transition-colors pointer-events-none z-10" />
              <Input
                name="spotify-url"
                type="url"
                value={spotifyUrl}
                onChange={handleUrlChange}
                placeholder="https://open.spotify.com/playlist/..."
                disabled={createImport.isPending}
                className="pl-12 h-14 text-base border border-stone-200 bg-stone-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all rounded-xl"
              />
            </div>

            <Button
              type="submit"
              disabled={createImport.isPending || !isValidUrl}
              className="w-full h-14 text-base font-medium bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-600 hover:from-emerald-700 hover:via-green-700 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-200 gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none active:scale-[0.98] rounded-xl"
              size="lg"
            >
              {createImport.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Starting Import...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Start Import</span>
                  <Sparkles className="w-4 h-4 opacity-80" />
                </>
              )}
            </Button>
          </form>
        </div>
      </motion.section>
    </div>
  );
}
