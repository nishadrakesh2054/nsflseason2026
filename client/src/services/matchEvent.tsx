import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { useState, useEffect } from "react";
import { getApiBySeason } from "../utils/getApiBySeason";
import type { Season } from "../context/SeasonContext";

type MatchEventsArgs = {
  matchId: string;
  season: Season;
};

export const matchEventApi = createApi({
  reducerPath: "matchEventApi",
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  tagTypes: ["MatchEvent"],
  endpoints: (builder) => ({
    getMatchEvents: builder.query({
      query: ({ matchId, season }: MatchEventsArgs) => {
        const api = getApiBySeason(season);
        return `${api}/api/match-events?match=${matchId}&limit=500`;
      },
      providesTags: (result, error, { matchId }: MatchEventsArgs) => [
        { type: "MatchEvent" as const, id: `LIST-${matchId}` },
      ],
      keepUnusedDataFor: 0,
      serializeQueryArgs: ({ queryArgs }) => {
        return queryArgs;
      },
    }),
  }),
});

export const { useGetMatchEventsQuery } = matchEventApi;

// Helper function to invalidate cache for a specific match
export const invalidateMatchEvents = (matchId: string) => {
  return matchEventApi.util.invalidateTags([
    { type: "MatchEvent", id: `LIST-${matchId}` },
  ]);
};

// Helper function to clear all match events cache
export const clearAllMatchEventsCache = () => {
  return matchEventApi.util.resetApiState();
};

// Custom hook for match events with proper cache management
export const useMatchEvents = (matchId: string, season: Season) => {
  const result = useGetMatchEventsQuery(
    { matchId, season },
    {
      skip: !matchId,
      refetchOnMountOrArgChange: true,
    }
  );

  return result;
};

// Custom hook that completely bypasses cache
export const useFreshMatchEvents = (matchId: string, season: Season) => {
  const result = useGetMatchEventsQuery(
    { matchId, season },
    {
      skip: !matchId,
      refetchOnMountOrArgChange: true,
    }
  );

  return result;
};



// Custom hook that uses direct fetch to bypass RTK Query caching with polling
// export const useDirectMatchEvents = (matchId: string) => {
//     const [data, setData] = useState<any>(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [isError, setIsError] = useState(false);
  
//     useEffect(() => {
//       if (!matchId) {
//         setData(null);
//         setIsLoading(false);
//         setIsError(false);
//         return;
//       }
  
//       let isMounted = true;
  
//       const fetchEvents = async () => {
//         try {
//           if (isMounted) setIsLoading(true);
//           const response = await fetch(
//             `${BASE_URL}/api/match-events?match=${matchId}&limit=500`
//           );
//           if (!response.ok) {
//             throw new Error("Failed to fetch match events");
//           }
//           const result = await response.json();
//           if (isMounted) {
//             setData(result);
//             setIsError(false);
//           }
//         } catch (error) {
//           console.error("Error fetching match events:", error);
//           if (isMounted) setIsError(true);
//         } finally {
//           if (isMounted) setIsLoading(false);
//         }
//       };
  
//       // Initial fetch
//       fetchEvents();
  
//       // Set interval to refetch every 20 seconds
//     //   const interval = setInterval(fetchEvents, 60000);
  
//       return () => {
//         isMounted = false;
//         // clearInterval(interval);
//       };
//     }, [matchId]);
  
//     return { data, isLoading, isError };
//   };
  

export const useDirectMatchEvents = (matchId: string, season: Season) => {
  // 1. Try the RTK-Query cache first (instant if we have it)
  const {
    data: cached,
    isLoading: cacheLoading,
    isFetching: cacheFetching,
    isError: cacheError,
    refetch,
  } = useGetMatchEventsQuery(
    { matchId, season },
    {
      skip: !matchId,
      // live updates every 15 s
      refetchOnMountOrArgChange: 3, // refetch if args change >3 s
    }
  );

  // 2. Local state for the *displayed* data
  const [displayData, setDisplayData] = useState<any>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Sync cache → display (instant on subsequent visits)
  useEffect(() => {
    if (cached) {
      setDisplayData(cached);
      setIsInitialLoad(false);
    }
  }, [cached]);

  // 3. If we have **no cache**, do a single direct fetch (first visit)
  useEffect(() => {
    if (!matchId) {
      setDisplayData(null);
      setIsInitialLoad(false);
      return;
    }

    // If cache already gave us data → nothing to do
    if (cached) return;

    let aborted = false;
    let controller: AbortController | undefined;

    const directFetch = async () => {
      controller = new AbortController();
      try {
        const api = getApiBySeason(season);
        const res = await fetch(`${api}/api/match-events?match=${matchId}&limit=500`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Network error");
        const json = await res.json();
        if (!aborted) {
          setDisplayData(json);
          setIsInitialLoad(false);
        }
      } catch (e: any) {
        if (!aborted && e.name !== "AbortError") {
          console.error(e);
        }
      }
    };

    directFetch();

    return () => {
      aborted = true;
      controller?.abort();
    };
  }, [matchId, cached]);

  // -------------------------------------------------
  // Public return value
  // -------------------------------------------------
  const isLoading = isInitialLoad && cacheLoading;   // only true on very first load
  const isFetching = cacheFetching;                 // background polling
  const isError = cacheError;

  return {
    data: displayData,
    isLoading,
    isFetching,
    isError,
    refetch,               // manual refresh if you need it
  };
};