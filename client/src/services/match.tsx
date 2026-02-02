// src/services/match.ts

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { MatchResponse, MatchDetails } from "../types/match";
import { getApiBySeason } from "../utils/getApiBySeason";
import type { Season } from "../context/SeasonContext";

export const matchApi = createApi({
  reducerPath: "matchApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "",
  }),
  tagTypes: ["Match"],
  endpoints: (builder) => ({
    getMatches: builder.query<MatchResponse, Season>({
      query: (season) => {
        const api = getApiBySeason(season);
        return `${api}/api/matches?limit=40`;
      },
      providesTags: ["Match"],
    }),
    getMatchById: builder.query<MatchDetails, { season: Season; id: string }>({
      query: ({ season, id }) => {
        const api = getApiBySeason(season);
        return `${api}/api/matches/${id}`;
      },
      providesTags: (result, error, { id }) => {
        return [{ type: "Match", id }];
      },
    }),
  }),
});

export const { useGetMatchesQuery, useGetMatchByIdQuery } = matchApi;
