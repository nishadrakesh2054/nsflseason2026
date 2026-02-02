import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { PostResponse, Post } from "../types/post"; // Assuming you have a `Post` type too

export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL_2026 + "/api",
  }),
  tagTypes: ["Posts"], // Optional if you plan to use cache invalidation
  endpoints: (builder) => ({
    getActivePost: builder.query<Post | null, void>({
      query: () => "/posts?where[isActive][equals]=true",
      transformResponse: (response: PostResponse): Post | null =>
        response?.docs?.[0] || null,
      providesTags: ["Posts"],
    }),
  }),
});

export const { useGetActivePostQuery } = postApi;
