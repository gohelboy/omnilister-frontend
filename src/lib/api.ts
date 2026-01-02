import axios from "axios";
import type { ImportResponse, YouTubeAuthResponse, YouTubeProfileResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token interceptor
api.interceptors.request.use((config) => {
  // Clerk token will be added via middleware
  return config;
});

// Re-export types for convenience
export type { ImportResponse, YouTubeAuthResponse, YouTubeProfileResponse };
export type { Track } from "@/types";

export interface ImportListItem {
  id: string;
  spotifyPlaylistId: string;
  youtubePlaylistId: string | null;
  status: string;
  progress: number;
  createdAt: string;
  stats: {
    total: number;
    completed: number;
    skipped: number;
    failed: number;
  };
}

export interface ImportsListResponse {
  success: boolean;
  data: ImportListItem[];
}

export const importsApi = {
  create: async (
    spotifyPlaylistUrl: string,
    token: string,
  ): Promise<ImportResponse> => {
    const response = await api.post<ImportResponse>(
      "/imports",
      { spotifyPlaylistUrl },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  getAll: async (token: string): Promise<ImportsListResponse> => {
    const response = await api.get<ImportsListResponse>("/imports", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  get: async (id: string, token: string): Promise<ImportResponse> => {
    const response = await api.get<ImportResponse>(`/imports/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  getYouTubeAuthUrl: async (token: string): Promise<YouTubeAuthResponse> => {
    const response = await api.get<YouTubeAuthResponse>("/auth/youtube", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  getYouTubeProfile: async (token: string): Promise<YouTubeProfileResponse> => {
    const response = await api.get<YouTubeProfileResponse>("/auth/youtube/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },
};
