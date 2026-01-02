import { useState, useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { importsApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function useYouTubeAuth() {
  const { getToken } = useAuth();
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = async () => {
    setConnecting(true);
    setError(null);

    try {
      const token = await getToken();
      if (!token) throw new Error("Not authenticated");

      const response = await importsApi.getYouTubeAuthUrl(token);
      window.location.href = response.data.authUrl;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to get YouTube auth URL",
      );
      setConnecting(false);
    }
  };

  return { connect, connecting, error };
}

/**
 * Hook to fetch YouTube profile information
 */
export function useYouTubeProfile() {
  const { getToken, isSignedIn } = useAuth();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["youtube-profile"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not authenticated");
      const response = await importsApi.getYouTubeProfile(token);
      return response.data;
    },
    enabled: isSignedIn === true,
    retry: false,
    refetchOnWindowFocus: false,
  });

  return {
    profile: data,
    isLoading,
    isConnected: !!data && !error,
    error: error ? (error instanceof Error ? error.message : "Failed to fetch profile") : null,
    refetch,
  };
}
