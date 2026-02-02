import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const teamRegistrationApi = createApi({
  reducerPath: "teamRegistrationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL_2026 + "/api",
  }),
  tagTypes: ["TeamRegistrations"],
  endpoints: (builder) => ({
    createSchoolRegistration: builder.mutation({
      query: (formData) => ({
        url: "/registrations", 
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["TeamRegistrations"],
    }),
  }),
});

export const { useCreateSchoolRegistrationMutation } = teamRegistrationApi;



