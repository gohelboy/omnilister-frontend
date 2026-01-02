import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@clerk/nextjs";
import { importsApi } from "@/lib/api";

export function useCreateImport() {
  const { getToken } = useAuth();

  return useMutation({
    mutationFn: async (spotifyPlaylistUrl: string) => {
      const token = await getToken();
      if (!token) throw new Error("Not authenticated");
      return importsApi.create(spotifyPlaylistUrl, token);
    },
  });
}
