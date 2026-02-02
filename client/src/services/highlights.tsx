import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HighlightResponse, HighlightByIdResponse } from "../types/highlights";
import { getApiBySeason } from "../utils/getApiBySeason";
import type { Season } from "../context/SeasonContext";

export const highlightApi = createApi({
  reducerPath: "highlightApi",
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  tagTypes: ["Highlights"],
  endpoints: (builder) => ({
    getHighlights: builder.query<HighlightResponse, Season>({
      query: (season) => {
        const api = getApiBySeason(season);
        return `${api}/api/highlights`;
      },
      providesTags: ["Highlights"],
    }),

    getHighlightById: builder.query<HighlightByIdResponse, { season: Season; id: number }>({
      query: ({ season, id }) => {
        const api = getApiBySeason(season);
        return `${api}/api/highlights/${id}`;
      },
      providesTags: (result, error, { id }) => [{ type: "Highlights", id }],
    }),
  }),
});

export const { useGetHighlightsQuery, useGetHighlightByIdQuery } = highlightApi;


