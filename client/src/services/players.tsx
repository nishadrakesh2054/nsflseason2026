// src/services/player.ts

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { PlayerResponse, PlayerByIdResponse } from "../types/players";
import { getApiBySeason } from "../utils/getApiBySeason";
import type { Season } from "../context/SeasonContext";

type PlayersListArgs = {
  season: Season;
  page?: number;
  limit?: number;
};

type PlayersByTeamArgs = {
  season: Season;
  teamId: string;
};

export const playerApi = createApi({
  reducerPath: "playerApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "",
  }),
  tagTypes: ["Players"],
  endpoints: (builder) => ({
    getPlayers: builder.query<PlayerResponse, PlayersListArgs>({
      query: ({ season, page, limit }) => {
        const api = getApiBySeason(season);
        return {
          url: `${api}/api/players`,
          params: {
            page: page ?? 1,
            limit: limit ?? 10,
          },
        };
      },
      providesTags: ["Players"],
    }),

    // Keep single-player endpoints using relative base for now (not used in UI yet)
    getPlayerById: builder.query<PlayerByIdResponse, number>({
      query: (id) => `/players/${id}`,
      providesTags: (result, error, id) => [{ type: "Players", id }],
    }),

    getPlayersByTeamId: builder.query<PlayerResponse, PlayersByTeamArgs>({
      query: ({ season, teamId }) => {
        const api = getApiBySeason(season);
        return `${api}/api/teams/${teamId}/players?limit=100`;
      },
      providesTags: (result, error, { teamId }) => [
        { type: "Players", id: teamId },
      ],
    }),

    getPlayerFromTeam: builder.query<
      PlayerByIdResponse,
      { teamId: number; playerId: number }
    >({
      query: ({ teamId, playerId }) => `/teams/${teamId}/players/${playerId}`,
      providesTags: (result, error, { teamId, playerId }) => [
        { type: "Players", id: playerId },
      ],
    }),
  }),
});

export const {
  useGetPlayersQuery,
  useGetPlayerByIdQuery,
  useGetPlayersByTeamIdQuery,
  useGetPlayerFromTeamQuery,
} = playerApi;



