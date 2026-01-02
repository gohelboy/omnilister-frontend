import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/nextjs";
import { importsApi, ImportResponse } from "@/lib/api";

const POLL_INTERVAL = 2000; // Poll every 2 seconds for better real-time updates

export function useImport(importId: string | null) {
  const { getToken } = useAuth();

  const {
    data: response,
    isLoading: loading,
    error: queryError,
    dataUpdatedAt,
  } = useQuery({
    queryKey: ["import", importId],
    queryFn: async () => {
      if (!importId) return null;

      const token = await getToken();
      if (!token) throw new Error("Not authenticated");

      const response = await importsApi.get(importId, token);
      return response;
    },
    enabled: !!importId,
    refetchInterval: (query) => {
      const data = query.state.data as ImportResponse | null;
      if (!data?.data) return false;
      const status = data.data.status;
      // Poll if running or pending - keep polling even after completion for a bit to show final state
      if (status === "RUNNING" || status === "PENDING") {
        return POLL_INTERVAL;
      }
      // Poll once more after completion to ensure we have final data
      if (status === "DONE" || status === "FAILED") {
        return false; // Stop polling when done
      }
      return false;
    },
    retry: 1,
  });

  const data = response?.data || null;
  const error = queryError
    ? (queryError as any)?.response?.data?.error ||
      (queryError as Error)?.message ||
      "Failed to load import"
    : null;

  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt) : null;

  // Format last updated time
  const getLastUpdatedText = () => {
    if (!lastUpdated) return null;

    const now = new Date();
    const diffSeconds = Math.floor(
      (now.getTime() - lastUpdated.getTime()) / 1000,
    );

    if (diffSeconds < 5) return "Just now";
    if (diffSeconds < 60) return `${diffSeconds}s ago`;
    if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}m ago`;
    return lastUpdated.toLocaleTimeString();
  };

  return {
    data,
    loading,
    error,
    lastUpdated,
    getLastUpdatedText,
    refetch: () => {},
  };
}
