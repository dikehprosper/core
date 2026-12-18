import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const baseUrl = process.env.REACT_APP_API_URL;

const baseQueryWithInterceptor = (baseOptions) => {
  const baseQuery = fetchBaseQuery({
    baseUrl: baseUrl,
    prepareHeaders: async (headers) => {
      const token = localStorage.getItem("Tkn");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
    ...baseOptions,
  });

  return async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    if (result.error && result.error.status === 401) {
      localStorage.removeItem("Tkn");
      const { clearClientData } = await import("../../features/client");
      api.dispatch(clearClientData());
      window.location.replace("/login");
    }

    return result;
  };
};

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: baseQueryWithInterceptor(),
  tagTypes: ["User"],
  endpoints: () => ({}),
});
