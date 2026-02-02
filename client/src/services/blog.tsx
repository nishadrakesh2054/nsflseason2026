import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BlogResponse, BlogByIdResponse } from "../types/blog";
import { getApiBySeason } from "../utils/getApiBySeason";
import type { Season } from "../context/SeasonContext";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  tagTypes: ["Blogs"],
  endpoints: (builder) => ({
    getBlogs: builder.query<
      BlogResponse,
      { season: Season; page?: number; limit?: number; category?: string }
    >({
      query: ({ season, ...params }) => {
        const api = getApiBySeason(season);
        return `${api}/api/blogs?limit=100`;
      },
      providesTags: ["Blogs"],
    }),

    getBlogById: builder.query<BlogByIdResponse, { season: Season; id: string }>({
      query: ({ season, id }) => {
        const api = getApiBySeason(season);
        return `${api}/api/blogs/${id}`;
      },
      providesTags: (result, error, { id }) => [{ type: "Blogs", id }],
    }),
  }),
});

export const { useGetBlogsQuery, useGetBlogByIdQuery } = blogApi;



