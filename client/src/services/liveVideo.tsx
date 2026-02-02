// src/services/liveVideo.ts

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { LiveVideoResponse } from "../types/liveVideo";
import { getApiBySeason } from "../utils/getApiBySeason";

export const liveVideoApi = createApi({
  reducerPath: "liveVideoApi",
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  tagTypes: ["LiveVideo"],
  endpoints: (builder) => ({
    // Fixed to Season 2026 only
    getLiveVideos: builder.query<LiveVideoResponse, void>({
      query: () => {
        const api = getApiBySeason('2026');
        return `${api}/api/watchlive`;
      },
      providesTags: ["LiveVideo"],
    }),
  }),
});

export const { useGetLiveVideosQuery } = liveVideoApi;
