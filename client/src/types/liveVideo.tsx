// export interface LiveVideo {
//   createdAt: string;
//   updatedAt: string;
//   videoUrl: string;
//   videoId: string;
//   isActive: boolean;
//   id: string;
// }

// export interface LiveVideoResponse {
//   docs: LiveVideo[];
//   totalDocs: number;
//   limit: number;
//   totalPages: number;
//   page: number;
//   pagingCounter: number;
//   hasPrevPage: boolean;
//   hasNextPage: boolean;
//   prevPage: number | null;
//   nextPage: number | null;
// }


export interface LiveVideo {
  id: string;
  platform: 'youtube' | 'twitch';
  videoUrl?: string;       // for YouTube
  videoId?: string;        // optional, for YouTube
  twitchChannel?: string;  // for Twitch
  embedUrl: string;        // generated embed URL
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LiveVideoResponse {
  docs: LiveVideo[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}
