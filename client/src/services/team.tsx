


import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { TeamResponse, Team } from "../types/team";
import { getApiBySeason } from "../utils/getApiBySeason";
import type { Season } from "../context/SeasonContext";

export const teamApi = createApi({
  reducerPath: "teamApi",
  baseQuery: fetchBaseQuery({ baseUrl: "" }), // Dynamic base URL per query
  tagTypes: ["Teams"],
  endpoints: (builder) => ({
    // Fetch all teams for a season
    getTeams: builder.query<TeamResponse, Season>({
      query: (season) => {
        const api = getApiBySeason(season);
        return `${api}/api/teams`;
      },
      transformResponse: (response: TeamResponse) => ({
        ...response,
        // Sort by updatedAt descending
        docs: response.docs.sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        ),
      }),
      providesTags: ["Teams"],
    }),

    // Fetch single team by ID and season
    getTeamById: builder.query<Team, { season: Season; id: string }>({
      query: ({ season, id }) => {
        const api = getApiBySeason(season);
        return `${api}/api/teams/${id}?depth=2`;
      },
      providesTags: (result, error, { id }) => [{ type: "Teams", id }],
    }),
  }),
});

export const { useGetTeamsQuery, useGetTeamByIdQuery } = teamApi;
