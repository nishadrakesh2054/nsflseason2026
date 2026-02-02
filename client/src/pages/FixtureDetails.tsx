import { Link, useParams } from "react-router-dom";
import { useMemo, memo, useEffect, useState } from "react";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useGetMatchByIdQuery } from "../services/match";
import {
  useDirectMatchEvents,
  clearAllMatchEventsCache,
} from "../services/matchEvent";
import type { MatchEvent } from "../types/matchEvent";

import { FaArrowUp, FaArrowDown, FaFutbol } from "react-icons/fa";

import { format, isToday } from "date-fns";
import SEO from "../components/SEO";
import { useSeason } from "../context/SeasonContext";

const BASE_URL = import.meta.env.VITE_API_BASE_URL_2025 || "https://api.nepalschoolfootballleague.com";

// Helper function to get event icon
const getEventIcon = (eventType: string) => {
  switch (eventType) {
    case "goal":
      return (
        <FaFutbol className="text-blue-600 text-xl inline-flex items-center align-middle ml-1" />
      );

    case "yellow_card":
      return (
        <span className="text-yellow-500 text-xl ml-1 inline-flex items-center align-middle">
          🟨
        </span>
      );
    case "red_card":
      return (
        <span className="text-red-600 text-xl ml-1 inline-flex items-center align-middle">
          🟥
        </span>
      );

    case "sub_out":
      return (
        <FaArrowDown className="text-red-600 text-xl inline-flex items-center align-middle ml-1" />
      );
    case "sub_in":
      return (
        <FaArrowUp className="text-green-600 text-xl inline-flex items-center align-middle ml-1" />
      );

    case "own_goal":
      return (
        <>
          <FaFutbol className="text-red-700 text-xl inline-flex items-center align-middle ml-1" />

          <span className="text-xs">OG</span>
        </>
      );

    default:
      return null;
  }
};

// Memoized player card component to prevent unnecessary re-renders
const PlayerCard = memo(({ player }: { player: any }) => (
  <div className="flex items-center justify-between md:p-2 p-1 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors mb-2">
    <div className="flex items-center md:space-x-3 space-x-1">
      <img
        src={player.img?.url ? `${BASE_URL}${player.img.url}` : "/user.png"}
        alt={player.name}
        className="w-10 h-10 rounded-full object-contain"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/user.png";
        }}
      />
      <div className="flex items-start flex-col">
        <h4 className="font-semibold text-gray-800 md:text-sm text-[12px] leading-tight sm:leading-normal">
          {player.name}
        </h4>
        <p className="md:text-sm text-xs text-gray-600 capitalize">
          {player.position}
        </p>
      </div>
    </div>
  </div>
));

const getRelationId = (
  value: { id: string } | string | undefined
): string | undefined => {
  if (!value) return undefined;
  return typeof value === "string" ? value : value.id;
};

const FixtureDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const { season } = useSeason();

  // Clear cache when match ID changes
  useEffect(() => {
    if (id && id !== currentMatchId) {
      // Clear all match events cache when switching matches
      clearAllMatchEventsCache();
      setCurrentMatchId(id);
    }
  }, [id, currentMatchId]);

  // Fetch match data
  const {
    data: match,
    isLoading,
    isError,
  } = useGetMatchByIdQuery(
    { season, id: id || "" },
    {
      skip: !id,
      // pollingInterval: 5000,
    }
  );

  const {
    data: matchEvents,
    isLoading: eventsLoading,
    isError: eventsError,
  } = useDirectMatchEvents(id || "", season);

  // Parse and memoize match date
  const matchDate = useMemo(() => {
    if (!match) return null;
    try {
      // Use match_date as a full ISO datetime
      const dateObj = new Date(match.match_date);
      if (isNaN(dateObj.getTime())) {
        throw new Error("Invalid date format");
      }
      return dateObj;
    } catch (e) {
      console.error("Date parsing error:", e);
      return null;
    }
  }, [match]);

  // Memoize status display to prevent recalculations

  const [statusDisplay, statusClass] = useMemo(() => {
    if (!match || !matchDate) return ["", ""];

    if (match.status === "running")
      return ["LIVE NOW", "bg-red-100 text-red-800"];

    if (isToday(matchDate)) return ["TODAY", "bg-yellow-100 text-yellow-800"];

    if (match.status === "completed")
      return ["COMPLETED", "bg-green-100 text-green-800"];

    return ["UPCOMING", "bg-blue-100 text-blue-800"];
  }, [match, matchDate]);

  // Memoize team logos
  const [homeLogo, awayLogo] = useMemo(() => {
    if (!match || !match.homeTeam || !match.awayTeam) return ["", ""];
    return [
      match.homeTeam.team_logo?.url
        ? `${BASE_URL}${match.homeTeam.team_logo.url}`
        : "/images/default-logo.png",
      match.awayTeam.team_logo?.url
        ? `${BASE_URL}${match.awayTeam.team_logo.url}`
        : "/images/default-logo.png",
    ];
  }, [match]);

  // Handle loading and error states
  if (!id) {
    return <ErrorMessage message="Match ID is missing" />;
  }

  if (isLoading) return <Loader />;

  if (isError || !match || !matchDate) {
    return <ErrorMessage message="Failed to load match. Please try again." />;
  }

  return (
    <>
      <SEO 
        title={`${match.homeTeam?.team_name || 'Home'} vs ${match.awayTeam?.team_name || 'Away'}`}
        description="Detailed information about a specific NSFL fixture."
        path={`/fixture/${id}`}
      />

      <div
        className="relative py-24 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.7)), url('/leftg.png')",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Match Center
          </h1>
          <nav className="text-white flex justify-center items-center space-x-2">
            <span className="text-xl font-semibold text-white">
              {match.homeTeam?.team_name || "Home Team"}
            </span>
            <span className="text-3xl font-bold text-red-500">VS</span>
            <span className="text-xl font-semibold text-white">
              {match.awayTeam?.team_name || "Away Team"}
            </span>{" "}
          </nav>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12 -mt-16">
        <div className="bg-white rounded-xl shadow-2xl p-6 md:p-6 transition-all duration-300">
          {/* Status Badge */}
          <div className="flex justify-center mb-6">
            <span
              className={`px-5 py-2 rounded-full font-semibold ${statusClass}`}
            >
              {statusDisplay}
            </span>
          </div>

          {/* Match Header - Mobile View */}
          <div className="md:hidden flex justify-between items-center mb-8">
            <div className="text-center w-1/3">
              <img
                src={homeLogo}
                alt={match.homeTeam.team_name}
                className="w-16 h-16 mx-auto object-contain"
                loading="lazy"
              />
              <h3 className="mt-2 font-bold">{match.homeTeam.team_name}</h3>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold flex items-center justify-center">
                <span>{match.scoreHome ?? "-"}</span>
                <span className="mx-2">:</span>
                <span>{match.scoreAway ?? "-"}</span>
              </div>
            </div>

            <div className="text-center w-1/3">
              <img
                src={awayLogo}
                alt={match.awayTeam.team_name}
                className="w-16 h-16 mx-auto object-contain"
                loading="lazy"
              />
              <h3 className="mt-2 font-bold">{match.awayTeam.team_name}</h3>
            </div>
          </div>

          {/* Match Details */}
          <div className="grid md:grid-cols-3 gap-4 items-start">
            {/* Home Team - Desktop View */}
            <div className="hidden md:block text-center space-y-6">
              <div className="inline-block p-3 b rounded-full">
                <img
                  src={homeLogo}
                  alt={match.homeTeam.team_name}
                  className="w-32 h-32 object-contain"
                  loading="lazy"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {match.homeTeam.team_name}
              </h2>

              <div className=" overflow-y-auto pr-2">
                <h3 className="text-lg font-semibold mb-3 text-left uppercase">
                  Starting XI
                </h3>
                {match.homeCaptain && (
                  <div className="flex items-center justify-between md:p-2 p-1 ms-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors mb-2">
                    <div className="flex items-center md:space-x-3 space-x-1">
                      <img
                        src={
                          match.homeCaptain.img?.url
                            ? `${BASE_URL}${match.homeCaptain.img.url}`
                            : "/user.png"
                        }
                        alt={match.homeCaptain.name || "Captain"}
                        className="w-10 h-10 rounded-full object-contain"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/user.png";
                        }}
                      />
                      <div className="flex items-start flex-col w-full">
                        <h4 className="font-semibold text-gray-800 text-sm leading-tight sm:leading-normal flex justify-between items-center w-full">
                          <span>{match.homeCaptain.name}</span>
                          <img
                            src="/captain2.png"
                            alt="Captain"
                            className="w-8 ml-50  object-contain"
                          />
                        </h4>
                        <p className="text-sm text-gray-600 capitalize">
                          {match.homeCaptain.position}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {match.homePlayers && match.homePlayers.length > 0 ? (
                  match.homePlayers.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>

              <div className=" overflow-y-auto pr-2">
                <h3 className="text-lg font-semibold mb-3 text-left uppercase">
                  Substitutes
                </h3>
                {match.homePlayersSubstitutes &&
                match.homePlayersSubstitutes.length > 0 ? (
                  match.homePlayersSubstitutes.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
            </div>

            {/* Match Info */}
            <div className="space-y-4 md:border-l md:border-r md:px-6 border-gray-200">
              <div className="space-y-1 text-center">
                <div className="text-xl md:text-2xl font-bold text-gray-900">
                  {format(matchDate, "EEEE, MMMM d, yyyy")}
                </div>
                <div className="text-md md:text-xl text-gray-600 font-medium ">
                  {format(matchDate, "h:mm a")} |{" "}
                  <span className="font-semibold text-gray-500">
                    {match.venue}
                  </span>
                </div>
              </div>

              {/* Score - Desktop View */}
              <div className="hidden md:flex justify-center items-center my-6">
                <div className="bg-gradient-to-r from-blue-100 via-white to-pink-100 rounded-2xl shadow-lg border-2 border-blue-200 px-10 py-4 flex items-center gap-8">
                  <div
                    className={`text-5xl font-bold ${
                      (match.scoreHome ?? 0) > (match.scoreAway ?? 0)
                        ? "text-green-600"
                        : "text-gray-900"
                    }`}
                  >
                    {match.scoreHome ?? "-"}
                  </div>
                  <div className="text-4xl font-extrabold mx-8 text-pink-500">
                    -
                  </div>
                  <div
                    className={`text-5xl font-bold ${
                      (match.scoreAway ?? 0) > (match.scoreHome ?? 0)
                        ? "text-green-600"
                        : "text-gray-900"
                    }`}
                  >
                    {match.scoreAway ?? "-"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Match Officials */}
                <div className="p-4 bg-gray-50 rounded-lg md:col-span-2 border border-gray-200 shadow-sm">
                  <h3 className="text-base font-bold text-gray-700 mb-3 uppercase tracking-wide">
                    Match Officials Information
                  </h3>
                  <div className="space-y-2 text-sm text-gray-800">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 font-medium">
                        Match Referee
                      </span>
                      <p className="font-semibold"> | {match.referee}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 font-medium">
                        Assistant Referee 1
                      </span>{" "}
                      |{" "}
                      <p className="font-semibold">{match.assistantReferee1}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 font-medium">
                        Assistant Referee 2
                      </span>{" "}
                      |{" "}
                      <p className="font-semibold">{match.assistantReferee2}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 font-medium">
                        Fourth Official
                      </span>{" "}
                      | <p className="font-semibold">{match.fourthOfficial}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Match Events */}
              <div className="bg-white mt-10 md:col-span-2" key={id}>
                {eventsLoading ? (
                  //   <div className="text-center py-4">
                  //     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                  //     <p className="mt-2 text-gray-600">Loading events...</p>
                  //   </div>
                  <div className="space-y-3 animate-pulse">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-10 h-4 bg-gray-400 rounded"></div>
                        <div className="w-32 h-4 bg-gray-400 rounded"></div>
                      </div>
                    ))}
                  </div>

                  
                ) : eventsError ? (
                  <div className="text-center py-4">
                    <p className="text-gray-500 text-sm">
                      Unable to load match events
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row md:divide-x md:divide-gray-300 gap-1">
                    {/* Home Team Events */}
                    <div className="flex-1 space-y-2">
                      <h5 className="text-md font-bold text-gray-800 uppercase tracking-wide">
                        {match.homeTeam.team_name}
                      </h5>

                      <ul className="text-gray-600 space-y-1 text-sm">
                        {matchEvents?.docs && matchEvents.docs.length > 0
                          ? matchEvents.docs

                              .filter(
                                (event: MatchEvent) =>
                                  getRelationId(event.teamSelection) ===
                                    getRelationId(match.homeTeam) &&
                                  getRelationId(event.match) === match.id
                              )

                              .sort((a: MatchEvent, b: MatchEvent) => {
                                return (
                                  new Date(a.createdAt).getTime() -
                                  new Date(b.createdAt).getTime()
                                );
                              })

                              .map((event: MatchEvent) => (
                                <li
                                  key={event.id}
                                  className="flex flex-col gap-1"
                                >
                                  {/* For substitution */}
                                  {event.eventType === "substitution" ? (
                                    <>
                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-600">
                                          {event.minute}
                                        </span>
                                        <span className="">
                                          {event.playerOut?.name ||
                                            "Player Out"}
                                        </span>
                                        <FaArrowDown className="inline text-red-600 mb-[2px]  text-xl  items-center align-middle ml-1" />
                                      </div>

                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-600">
                                          {event.minute}
                                        </span>
                                        <span className="">
                                          {event.playerIn?.name || "Player In"}
                                        </span>
                                        <FaArrowUp className="inline text-green-600 mb-[2px]  text-xl  items-center align-middle ml-1" />
                                      </div>
                                    </>
                                  ) : (
                                    // For other event types
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium text-gray-600">
                                        {event.minute}
                                      </span>
                                      <span className="ml-1">
                                        {event.player?.name || "Unknown Player"}{" "}
                                        {getEventIcon(event.eventType)}
                                      </span>
                                    </div>
                                  )}
                                </li>
                              ))
                          : null}
                        {(!matchEvents?.docs ||
                          matchEvents.docs.filter(
                            (event: MatchEvent) =>
                              event.teamSelection?.id === match.homeTeam.id
                          ).length === 0) && (
                          <li className="text-gray-500 italic text-sm">
                            No events recorded
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Away Team Events */}
                    <div className="flex-1 space-y-1 md:pl-6">
                      <h5 className="text-md font-bold text-gray-800 uppercase tracking-wide">
                        {match.awayTeam.team_name}
                      </h5>
                      <ul className="text-gray-600 space-y-2 text-sm">
                        {matchEvents?.docs && matchEvents.docs.length > 0
                          ? matchEvents.docs

                              .filter(
                                (event: MatchEvent) =>
                                  getRelationId(event.teamSelection) ===
                                    getRelationId(match.awayTeam) &&
                                  getRelationId(event.match) === match.id
                              )

                              .sort((a: MatchEvent, b: MatchEvent) => {
                                return (
                                  new Date(a.createdAt).getTime() -
                                  new Date(b.createdAt).getTime()
                                );
                              })

                              .map((event: MatchEvent) => (
                                <li
                                  key={event.id}
                                  className="flex flex-col gap-1"
                                >
                                  {/* For substitution */}
                                  {event.eventType === "substitution" ? (
                                    <>
                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-600">
                                          {event.minute}
                                        </span>
                                        <span className="">
                                          {event.playerOut?.name ||
                                            "Player Out"}
                                        </span>
                                        <FaArrowDown className="inline text-red-600 mb-[2px]  text-xl  items-center align-middle ml-1" />
                                      </div>

                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-600">
                                          {event.minute}
                                        </span>
                                        <span className="">
                                          {event.playerIn?.name || "Player In"}
                                        </span>
                                        <FaArrowUp className="inline text-green-600 mb-[2px] text-xl  items-center align-middle ml-1" />
                                      </div>
                                    </>
                                  ) : (
                                    // For other event types
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium text-gray-600">
                                        {event.minute}
                                      </span>
                                      <span className="ml-1">
                                        {event.player?.name || "Unknown Player"}{" "}
                                        {getEventIcon(event.eventType)}
                                      </span>
                                    </div>
                                  )}
                                </li>
                              ))
                          : null}
                        {(!matchEvents?.docs ||
                          matchEvents.docs.filter(
                            (event: MatchEvent) =>
                              event.teamSelection?.id === match.awayTeam.id
                          ).length === 0) && (
                          <li className="text-gray-500 italic text-sm">
                            No events recorded
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Away Team - Desktop View */}
            <div className="hidden md:block text-center space-y-6">
              <div
                className="inline-block p-3 
               rounded-full"
              >
                <img
                  src={awayLogo}
                  alt={match.awayTeam.team_name}
                  className="w-32 h-32 object-contain"
                  loading="lazy"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {match.awayTeam.team_name}
              </h2>

              <div className=" overflow-y-auto pr-2">
                <h3 className="text-lg font-semibold mb-3 uppercase text-left">
                  Starting XI
                </h3>

                {match.awayCaptain && (
                  <div className="flex items-center justify-between md:p-2 p-1 ms-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors mb-2">
                    <div className="flex items-center md:space-x-3 space-x-1">
                      <img
                        src={
                          match.awayCaptain.img?.url
                            ? `${BASE_URL}${match.awayCaptain.img.url}`
                            : "/user.png"
                        }
                        alt={match.awayCaptain.name || "Captain"}
                        className="w-10 h-10 rounded-full object-contain"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/user.png";
                        }}
                      />
                      <div className="flex items-start flex-col w-full">
                        <h4 className="font-semibold text-gray-800 text-sm leading-tight sm:leading-normal flex justify-between items-center w-full">
                          <span>{match.awayCaptain.name}</span>
                          <img
                            src="/captain2.png"
                            alt="Captain"
                            className="w-8 ml-50  object-contain"
                          />
                        </h4>
                        <p className="text-sm text-gray-600 capitalize">
                          {match.awayCaptain.position}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {match.awayPlayers && match.awayPlayers.length > 0 ? (
                  match.awayPlayers.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
              <div className=" overflow-y-auto pr-2">
                <h3 className="text-lg font-semibold mb-3 text-left uppercase">
                  Substitutes
                </h3>
                {match.awayPlayersSubstitutes &&
                match.awayPlayersSubstitutes.length > 0 ? (
                  match.awayPlayersSubstitutes.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Player Lists */}
          <div className="mt-10 md:hidden grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase leading-tight">
                {match.awayTeam.team_name} <br /> Starting XI
              </h3>{" "}
              {match.awayCaptain && (
                <div className="flex items-center justify-between p-1 bg-gray-50  hover:bg-gray-100 transition-colors mb-2 ">
                  <div className="flex items-center space-x-2">
                    <img
                      src={
                        match.awayCaptain?.img?.url
                          ? `${BASE_URL}${match.awayCaptain.img?.url}`
                          : "/user.png"
                      }
                      alt={match.awayCaptain?.name}
                      className="w-10 h-10 rounded-full object-contain"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/user.png";
                      }}
                    />

                    <div className="flex items-start flex-col w-full">
                      <h4 className="font-semibold text-gray-800 text-[12px] leading-tight sm:leading-normal flex justify-between">
                        <span>{match.awayCaptain?.name}</span>

                        <img
                          src="/captain2.png"
                          alt="Captain"
                          className=" w-5 ml-2   object-contain "
                        />
                      </h4>
                      <p className="text-sm text-gray-600 capitalize ">
                        {match.awayCaptain?.position}{" "}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <div className="space-y-2 overflow-y-auto pr-2">
                {match.awayPlayers && match.awayPlayers.length > 0 ? (
                  match.awayPlayers.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase leading-tight">
                {match.awayTeam.team_name} <br /> Substitutes
              </h3>

              <div className="space-y-1 overflow-y-auto pr-2">
                {match.awayPlayersSubstitutes &&
                match.awayPlayersSubstitutes.length > 0 ? (
                  match.awayPlayersSubstitutes.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase leading-tight">
                {match.homeTeam.team_name} <br /> Starting XI
              </h3>
              {match.homeCaptain && (
                <div className="flex items-center justify-between p-1 bg-gray-50  hover:bg-gray-100 transition-colors mb-2">
                  <div className="flex items-center space-x-2">
                    <img
                      src={
                        match.homeCaptain?.img?.url
                          ? `${BASE_URL}${match.homeCaptain.img?.url}`
                          : "/user.png"
                      }
                      alt={match.homeCaptain?.name}
                      className="w-10 h-10 rounded-full object-contain"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/user.png";
                      }}
                    />

                    <div className="flex items-start flex-col w-full">
                      <h4 className="font-semibold text-gray-800 text-[12px] leading-tight sm:leading-normal flex justify-between">
                        <span>{match.homeCaptain?.name}</span>

                        <img
                          src="/captain2.png"
                          alt="Captain"
                          className=" w-5 ml-2   object-contain "
                        />
                      </h4>
                      <p className="text-sm text-gray-600 capitalize ">
                        {match.homeCaptain?.position}{" "}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1  overflow-y-auto pr-2">
                {match.homePlayers && match.homePlayers.length > 0 ? (
                  match.homePlayers.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase leading-tight">
                {match.homeTeam.team_name} <br /> Substitutes
              </h3>
              <div className="space-y-1  overflow-y-auto pr-2">
                {match.homePlayersSubstitutes &&
                match.homePlayersSubstitutes.length > 0 ? (
                  match.homePlayersSubstitutes.map((player) => (
                    <PlayerCard key={player.id} player={player} />
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No players assigned
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FixtureDetails;
