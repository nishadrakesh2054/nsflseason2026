import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SponsorApplication } from "../types/sponsorApplication";

export const sponsorApplicationApi = createApi({
  reducerPath: "sponsorApplicationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL_2026 + "/api",
  }),
  tagTypes: ["SponsorApplications"],
  endpoints: (builder) => ({
    createSponsorApplication: builder.mutation<any, SponsorApplication>({
      query: (applicationData) => ({
        url: "/sponsor-applications",
        method: "POST",
        body: applicationData,
      }),
      invalidatesTags: ["SponsorApplications"],
    }),
  }),
});

export const { useCreateSponsorApplicationMutation } = sponsorApplicationApi;
