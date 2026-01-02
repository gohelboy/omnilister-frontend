import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { importsApi } from "@/lib/api";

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
