export interface ImportResponse {
  success: boolean;
  data: {
    id: string;
    spotifyPlaylistId: string;
    youtubePlaylistId: string;
    totalTracks: number;
    status: string;
    progress: number;
    stats?: {
      total: number;
      completed: number;
      skipped: number;
      failed: number;
    };
    tracks?: Track[];
  };
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "SKIPPED" | "FAILED";
  youtubeVideoId?: string;
  errorMessage?: string;
}

export interface YouTubeAuthResponse {
  success: boolean;
  data: {
    authUrl: string;
  };
}

export interface YouTubeProfileResponse {
  success: boolean;
  data: {
    title: string;
    thumbnailUrl?: string;
  };
}

export type ImportStatus = "PENDING" | "RUNNING" | "DONE" | "FAILED";
