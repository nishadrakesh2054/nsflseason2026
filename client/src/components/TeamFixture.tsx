import React, { useState, useEffect } from "react";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useGetMatchesQuery } from "../services/match";
import { useNavigate } from "react-router-dom";
import { format, isToday, isAfter } from "date-fns";
import { Match } from "../types/match";
import { getHomeSeason } from "../utils/getHomeSeason";

const BASE_URL = import.meta.env.VITE_API_BASE_URL_2025 || "https://api.nepalschoolfootballleague.com";

const TeamFixture = () => {
  const navigate = useNavigate();
  // Home page season controlled by VITE_HOME_SEASON env variable
  const homeSeason = getHomeSeason();
  const { data: matchesData, isLoading, isError } = useGetMatchesQuery(homeSeason);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  type ProcessedMatch = Omit<Match, "homeTeam" | "awayTeam" | "matchDate"> & {
    matchDate: Date;
    homeTeam: Omit<Match["homeTeam"], "team_logo"> & { team_logo: string };
    awayTeam: Omit<Match["awayTeam"], "team_logo"> & { team_logo: string };
  };

  let matches: ProcessedMatch[] = [];
  let currentMatch: ProcessedMatch | null = null;
  let upcomingMatch: ProcessedMatch | null = null;

  if (matchesData?.docs) {
    matches = matchesData.docs
      .map((match: any) => {
        try {
          // Use match_date as a full ISO datetime
          const matchDate = new Date(match.match_date);
          return {
            ...match,
            matchDate,
            homeTeam: {
              ...match.homeTeam,
              team_logo: match.homeTeam.team_logo?.url
                ? `${BASE_URL}/${match.homeTeam.team_logo.url}`
                : "/images/default-logo.png",
            },
            awayTeam: {
              ...match.awayTeam,
              team_logo: match.awayTeam.team_logo?.url
                ? `${BASE_URL}/${match.awayTeam.team_logo.url}`
                : "/images/default-logo.png",
            },
          };
        } catch (error) {
          console.error(`Error processing match ${match.id}:`, error);
          return null;
        }
      })
      .filter((match): match is ProcessedMatch => match !== null)
      .filter((match: ProcessedMatch) => match.status !== "completed")
      .sort((a, b) => a.matchDate.getTime() - b.matchDate.getTime());

    const now = new Date();
    // Find currently running match
    currentMatch = matches.find((m) => m.status === "running") || null;
    // If no live match, find next match that is today or in the future
    if (!currentMatch) {
      currentMatch =
        matches.find(
          (m) =>
            m.matchDate && (isToday(m.matchDate) || isAfter(m.matchDate, now))
        ) || null;
    }
    // Set upcoming match (next after current)
    if (currentMatch) {
      const currentIndex = matches.findIndex((m) => m.id === currentMatch!.id);
      upcomingMatch = matches[currentIndex + 1] || null;
    } else {
      upcomingMatch = matches[0] || null;
    }
  }

  // Countdown effect
  useEffect(() => {
    if (!upcomingMatch) {
      setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const matchTime = upcomingMatch.matchDate;
      const distance = matchTime.getTime() - now.getTime();

      if (distance <= 0) {
        clearInterval(interval);
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        // You might want to refetch matches here
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setCountdown({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [upcomingMatch]);

  if (isLoading) return <Loader />;
  if (isError || !matchesData?.docs)
    return <ErrorMessage message="Error fetching matches" />;

  const getMatchStatusLabel = (match: ProcessedMatch) => {
    if (!match.matchDate) return "UPCOMING MATCH";
    if (match.status === "running") return "LIVE NOW";
    if (isToday(match.matchDate)) return "TODAY'S MATCH";
    return "UPCOMING MATCH";
  };

  return (
    <div className="w-full py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-stretch gap-6">
          {/* Left: Current Match Card */}
          <div className="w-full lg:w-1/2 relative rounded-xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow duration-300 min-h-[300px] flex flex-col">
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
              style={{ backgroundImage: "url('/leftg.png')" }}
            ></div>
            <div className="absolute inset-0 bg-black/50"></div>

            <div className="p-6 flex-grow flex flex-col relative z-10">
              <h3 className="text-center text-blue-200 text-sm font-semibold  uppercase tracking-wider">
                {currentMatch
                  ? getMatchStatusLabel(currentMatch)
                  : "No Current Match"}
              </h3>
            
              {currentMatch ? (
                <>
                  <div className="flex justify-center mb-6">
                    <div
                      className={`rounded-full py-1 px-6 shadow-lg ${
                        currentMatch.status === "running"
                          ? "bg-red-500 text-white animate-pulse"
                          : "bg-white text-black"
                      }`}
                    >
                      <span className="text-md md:text-lg  font-semibold uppercase tracking-wide">
                        {currentMatch.matchDate
                          ? format(
                              currentMatch.matchDate,
                              "MM/dd/yyyy - hh:mm a"
                            )
                          : "TBD"}
                      </span>
                    </div>
                  </div>

                  <div className="flex-grow flex items-center justify-between">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full p-2 flex items-center justify-center">
                        <img
                          src={currentMatch.homeTeam.team_logo}
                          alt={currentMatch.homeTeam.team_name}
                          className="w-13 h-13 md:h-16 md:w-16 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/image/stadium.png";
                          }}
                        />
                      </div>
                      <span className="mt-3 font-bold text-gray-50 md:text-lg text-md  text-center">
                        {currentMatch.homeTeam.team_name}
                      </span>
                      {currentMatch.status === "running" && (
                        <span className="text-2xl font-bold text-red-500">
                          {currentMatch.scoreHome ?? 0}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col items-center mx-4">
                      <div
                        className={`rounded-full w-10 h-10 flex items-center justify-center shadow-lg ${
                          currentMatch.status === "running"
                            ? "bg-red-500 text-white animate-pulse"
                            : "bg-[#f013ac] text-white"
                        }`}
                      >
                        <span className="text-sm font-semibold">VS</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full p-2 flex items-center justify-center">
                        <img
                          src={currentMatch.awayTeam.team_logo}
                          alt={currentMatch.awayTeam.team_name}
                          className="w-13 h-13 md:h-16 md:w-16 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/image/stadium.png";
                          }}
                        />
                      </div>
                      <span className="mt-3 font-bold text-gray-50 md:text-lg text-md text-center">
                        {currentMatch.awayTeam.team_name}
                      </span>
                      {currentMatch.status === "running" && (
                        <span className="text-2xl font-bold text-red-500">
                          {currentMatch.scoreAway ?? 0}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-center text-gray-300">
                  No current match available
                </p>
              )}
            </div>
          </div>

          {/* Right: Next Match Countdown Card */}
          <div className="w-full lg:w-1/2 rounded-xl shadow-xl overflow-hidden relative min-h-[300px]">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
              style={{ backgroundImage: "url('/rigthg.png')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/50"></div>

            <div className="relative z-10 p-6 h-full flex flex-col justify-between">
              {upcomingMatch ? (
                <>
                  <div>
                    <p className="text-blue-200 text-sm text-center">
                      Next Match Countdown
                    </p>

                    <div className="flex items-center justify-center">
                      <div className="flex items-center justify-center mt-2 mb-1 space-x-1 pr-2 ">
                        <img
                          src={upcomingMatch.homeTeam.team_logo}
                          alt={upcomingMatch.homeTeam.team_name}
                          className="w-10 h-10 object-contain "
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/images/default-logo.png";
                          }}
                        />
                        <p className="text-md sm:text-xl md:text-xl font-bold  border-red-900    uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 drop-shadow-lg ">
                          {upcomingMatch.homeTeam.team_name}
                        </p>
                      </div>

                      <span className="mx-4 text-white">vs</span>

                      <div className="flex items-center justify-center mt-2 mb-1 space-x-1 pl-2 ">
                        <p className="text-md sm:text-xl  md:text-xl font-bold  text-center uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 drop-shadow-lg ">
                          {" "}
                          {upcomingMatch.awayTeam.team_name}
                        </p>
                        <img
                          src={upcomingMatch.awayTeam.team_logo}
                          alt={upcomingMatch.awayTeam.team_name}
                          className="w-10 h-10 object-contain "
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/images/default-logo.png";
                          }}
                        />
                      </div>
                    </div>

                    <p className="text-center text-white font-medium">
                      {upcomingMatch.matchDate
                        ? format(upcomingMatch.matchDate, "EEEE, MMMM do yyyy")
                        : "TBD"}
                    </p>
                  </div>

                  <div className="mt-6">
                    <ul className="flex justify-between max-w-md mx-auto">
                      {[
                        { value: countdown.days, label: "Days" },
                        { value: countdown.hours, label: "Hours" },
                        { value: countdown.minutes, label: "Minutes" },
                        { value: countdown.seconds, label: "Seconds" },
                      ].map((item, index) => (
                        <li key={index} className="flex flex-col items-center">
                          <div className="bg-white/20 backdrop-blur-md rounded-lg w-16 h-16 flex items-center justify-center mb-1">
                            <span className="block text-2xl font-bold text-white">
                              {item.value.toString().padStart(2, "0")}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-blue-100">
                            {item.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-white font-medium">
                      Kickoff at:{" "}
                      <span className="text-blue-200">
                        {upcomingMatch.matchDate
                          ? format(upcomingMatch.matchDate, "hh:mm a")
                          : "TBD"}
                      </span>
                    </p>
                    <p className="text-sm text-blue-100 mt-2">
                      {upcomingMatch.venue}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <p className="text-white text-xl mb-2">No upcoming matches</p>
                  <p className="text-blue-200">
                    Check back later for schedule updates
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamFixture;
