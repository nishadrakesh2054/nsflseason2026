
import { useMemo } from "react";

import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaChevronRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_API_BASE_URL_2025 || "https://api.nepalschoolfootballleague.com";
import ErrorMessage from "./ErrorMessage";
import Loader from "./Loader";
import { useGetTablesQuery } from "../services/table";
import { useGetMatchesQuery } from "../services/match";
import { parseISO, isAfter, format, isToday } from "date-fns"; // Added imports
import { getHomeSeason } from "../utils/getHomeSeason";

const MatchFixture = () => {
  const navigate = useNavigate();
  // Home page season controlled by VITE_HOME_SEASON env variable
  const homeSeason = getHomeSeason();

  const {
    data: tablesData,
    isLoading: isTablesLoading,
    isError: isTablesError,
  } = useGetTablesQuery(homeSeason);


  const tables = useMemo(() => {
    if (!tablesData?.docs) return [];
  
    return tablesData.docs
      .map((table) => ({
        ...table,
        form: table.form
          ?.replace(/'/g, "")
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean),  // Simplified with Boolean
      }))
      .sort((a, b) => {
        // Primary sort: points (descending)
        if (b.points !== a.points) {
          return b.points - a.points;
        }
        // Secondary sort: goal difference (descending)
        return b.goalDifference - a.goalDifference;
      })
      .map((table, index) => ({
        ...table,
        position: index + 1,
      }));
  }, [tablesData]);

  const {
    data: matchesData,
    isLoading: isMatchesLoading,
    isError: isMatchesError,
  } = useGetMatchesQuery(homeSeason);

  if (isTablesLoading || isMatchesLoading) return <Loader />;

  if (
    isTablesError ||
    isMatchesError ||
    !tablesData?.docs ||
    !matchesData?.docs
  ) {
    return <ErrorMessage message="Failed to load data. Please try again." />;
  }

 


  
  // Updated match processing with proper date handling
  const matches = matchesData.docs
    .map((match) => {
      // Use match_date as a full ISO datetime
      const matchDate = new Date(match.match_date);
      return {
        ...match,
        matchDate, // Add parsed date object
        homeTeam: {
          ...match.homeTeam,
          team_logo: match.homeTeam.team_logo?.url
            ? `${BASE_URL}/${match.homeTeam.team_logo.url}`
            : "/images/default-logo.png",
        },
        awayTeam: {
          ...match.awayTeam,
          team_logo: match.awayTeam.team_logo.url
            ? `${BASE_URL}/${match.awayTeam.team_logo.url}`
            : "/images/default-logo.png",
        },
      };
    })
    .filter((match) => {
      const now = new Date();
      return (
        match.status === "upcoming" && isAfter(match.matchDate, now) // Use isAfter for reliable comparison
      );
    })
    .sort((a, b) => a.matchDate.getTime() - b.matchDate.getTime())
    .slice(0, 3);

  const renderFormIndicator = (form: string[]) => {
    return (
      <div className="flex space-x-1">
        {form.map((result, i) => (
          <span
            key={i}
            className={`w-5 h-5  flex items-center justify-center text-xs font-bold rounded-full
              ${
                result === "W"
                  ? "bg-green-500 text-white"
                  : result === "D"
                  ? "bg-yellow-500 text-white"
                  : "bg-red-500 text-white"
              }`}
          >
            {result}
          </span>
        ))}
      </div>
    );
  };
  const handleRowClick = (id: string) => {
    navigate(`/teams/${id}`);
  };
  return (
    <>
      <div className="py-12 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Points Table */}
            <div className="lg:col-span-2" data-aos="fade-right">
              <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                <div className="px-6 py-4 bg-gradient-to-r from-black/100 to-black/80">
                  <h2 className="text-xl font-bold text-white uppercase">
                    League Standings
                  </h2>
                  <small className="text-blue-100 ">
                    Current season points table
                  </small>
                </div>
                <div className="overflow-x-auto w-full">
                  <table className="min-w-full">
                    <thead className="bg-gray-100">
                      <tr className="text-left text-sm font-medium text-gray-700">
                        {/* <th className="p-4 w-12">Position</th> */}
                        <th className="p-2 sm:p-4">Team</th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          P
                        </th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          W
                        </th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          D
                        </th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          L
                        </th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          GF
                        </th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          GA
                        </th>
                        <th className="p-2 sm:p-4 text-center w-12 sm:w-16">
                          GD
                        </th>
                        <th className="p-2 sm:p-4 text-center w-16 sm:w-20 font-bold">
                          PTS
                        </th>
                        <th className="p-2 sm:p-4 text-center w-16 sm:w-20">
                          Form
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {tables.length > 0 ? (
                        tables.map((team) => (
                          <tr
                            key={team.id}
                            onClick={() => handleRowClick(team.team.id)}
                            className="hover:bg-blue-50 transition-colors"
                            data-aos="fade-up"
                            data-aos-delay={50}
                          >
                            {/* <td className="pl-8 pr-6 py-5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                {getPositionBadge(team.position)}
                            
                              </div>
                            </td> */}
                            <td className="p-2 sm:p-4">
                              <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-1">
                                <img
                                  src={`${BASE_URL}/${team.team.team_logo?.url}`}
                                  alt={team.team.team_name}
                                  className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                                />
                                <span className="text-gray-800 font-normal mt-1 sm:mt-0 sm:mr-8 uppercase hover:underline text-xs sm:text-base md:text-md break-words max-w-[80px] sm:max-w-[160px] md:max-w-[220px] truncate text-center sm:text-left">
                                  {team.team.team_name}
                                </span>
                              </div>
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              {team.played}
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              {team.won}
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              {team.drawn}
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              {team.lost}
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              {team.goalsFor}
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              {team.goalsAgainst}
                            </td>
                            <td className="p-2 sm:p-4 text-center text-gray-600">
                              <span
                                className={`inline-flex items-center justify-center w-12 px-2 py-1 rounded-full text-sm ${
                                  team.goalDifference >= 0
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {team.goalDifference >= 0
                                  ? `+${team.goalDifference}`
                                  : team.goalDifference}
                              </span>
                            </td>
                            <td className="p-2 sm:p-4 text-center font-bold text-blue-700">
                              {team.points}
                            </td>
                            <td className="pr-8 pl-4 py-5 text-center">
                              <div className="flex items-center justify-center gap-1">
                                {team.form && renderFormIndicator(team.form)}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={11}
                            className="text-center text-gray-500 py-8"
                          >
                            No league standings available yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            {/* Upcoming Matches */}

            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
              <div className="px-6 py-4 bg-gradient-to-r from-black/100 to-black/80">
                <h2 className="text-xl font-bold text-white uppercase">
                  Upcoming Matches
                </h2>
                <small className="text-blue-100 ">
                  Current week's fixtures
                </small>
              </div>

              <div className="divide-y divide-gray-200">
                {matches.length > 0 ? (
                  matches.map((match, index) => (
                    <div
                      key={match.id}
                      className="p-6 hover:bg-blue-50 transition-colors"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                      onClick={() => navigate(`/fixture/${match.id}`)}
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                        {/* Left Section: Date & Time */}
                        <div className="flex items-center gap-3 text-blue-600 text-xs">
                          <div className="flex items-center gap-1">
                            <FaCalendarAlt className="text-sm" />
                            <span className="font-medium">
                              {format(match.matchDate, "dd MMM yyyy")}{" "}
                              {/* Shows 19 Jun 2025 */}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaClock className="text-sm" />
                            <span className="font-medium">
                              {format(match.matchDate, "hh:mm a")}
                            </span>
                          </div>
                        </div>

                        {/* Right Section: Venue & Status */}
                        <div className="flex items-center  text-blue-600 text-xs">
                          <FaMapMarkerAlt className="text-base" />
                          <span>{match.venue}</span>
                          <span className="text-gray-500 font-medium capitalize gap-1">
                            ({isToday(match.matchDate) ? "Today" : match.status}
                            )
                          </span>
                        </div>
                      </div>

                      {/* <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={match.homeTeam.team_logo}
                            alt={match.homeTeam.team_name}
                            className="w-12 h-12 object-contain"
                          />
                          <span className="text-gray-800 font-medium hover:underline text-sm sm:text-base md:text-md break-words max-w-[100px] sm:max-w-[160px] md:max-w-[220px] uppercase">
                            {match.homeTeam.team_name}
                          </span>
                        </div>

                        <span className="text-gray-400 font-bold mx-2">VS</span>
                        <div className="flex items-center gap-3">
                          <img
                            src={match.awayTeam.team_logo}
                            alt={match.awayTeam.team_name}
                            className="w-12 h-12 object-contain"
                          />
                          <span className="text-gray-800 font-medium hover:underline text-sm sm:text-base md:text-md break-words max-w-[100px] sm:max-w-[160px] md:max-w-[220px] uppercase">
                            {match.awayTeam.team_name}
                          </span>
                        </div>
                      </div> */}
                      <div className="flex items-center justify-between mb-4 ">
                        {/* Home Team */}
                        <div className="flex flex-col items-center text-center gap-1  ">
                          <img
                            src={match.homeTeam.team_logo}
                            alt={match.homeTeam.team_name}
                            className="w-10 h-10 object-contain"
                            loading="lazy"
                          />
                          <span className="text-gray-800 font-medium hover:underline text-xs sm:text-sm uppercase break-words">
                            {match.homeTeam.team_name}
                          </span>
                        </div>

                        {/* VS Text */}
                        <span className="text-gray-400 font-bold mx-2">VS</span>

                        {/* Away Team */}
                        <div className="flex flex-col items-center text-center gap-1  ">
                          <img
                            src={match.awayTeam.team_logo}
                            alt={match.awayTeam.team_name}
                            className="w-10 h-10 object-contain"
                            loading="lazy"
                          />
                          <span className="text-gray-800 font-medium hover:underline text-xs sm:text-sm uppercase break-words">
                            {match.awayTeam.team_name}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    No upcoming matches scheduled.
                  </div>
                )}
              </div>
              <div className="p-5 text-center border-t border-gray-200">
                <button
                  className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
                  onClick={() => navigate("/fixture")}
                >
                  View All Fixtures <FaChevronRight className="inline ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MatchFixture;
