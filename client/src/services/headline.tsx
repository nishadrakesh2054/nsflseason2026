import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HeadlineResponse } from "../types/headline";

export const headlineApi = createApi({
  reducerPath: "headlineApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL_2026 + "/api",
  }),
  tagTypes: ["Headlines"],
  endpoints: (builder) => ({
    getHeadlines: builder.query<HeadlineResponse, void>({
      query: () => "/headlines?where[isActive][equals]=true&sort=order",
      providesTags: ["Headlines"],
    }),
  }),
});

export const { useGetHeadlinesQuery } = headlineApi;
