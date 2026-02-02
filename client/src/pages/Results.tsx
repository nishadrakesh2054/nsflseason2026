import React, { useMemo } from "react";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useGetMatchesQuery } from "../services/match";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Match } from "../types/match";
import SEO from "../components/SEO";
import { useSeason } from '../context/SeasonContext';
import SeasonHeader from "../components/SeasonHeader";
import { getApiBySeason } from "../utils/getApiBySeason";
import SeasonComingSoon from "../components/SeasonComingSoon";
import BreadcrumbSection from "../components/BreadcrumbSection";

// Define enhanced match type with computed properties
interface EnhancedMatch extends Match {
  matchDate: Date;
  homeTeamLogo: string;
  awayTeamLogo: string;
}

const Results = () => {
  const navigate = useNavigate();
  const { season } = useSeason();
  const { data: matchesData, isLoading, isError } = useGetMatchesQuery(season);

  // Get base URL for images based on season
  const baseUrl = getApiBySeason(season);

  const { matchesByWeek, sortedWeeks } = useMemo(() => {
    if (!matchesData?.docs) return { matchesByWeek: {}, sortedWeeks: [] };
    const completedMatches: EnhancedMatch[] = matchesData.docs
      .filter((match) => match.status === "completed")
      .map((match) => {
        const dateObj = new Date(match.match_date);
        return {
          ...match,
          matchDate: dateObj,
          homeTeamLogo: match.homeTeam.team_logo?.url
            ? `${baseUrl}${match.homeTeam.team_logo.url}`
            : "/images/default-logo.png",
          awayTeamLogo: match.awayTeam.team_logo?.url
            ? `${baseUrl}${match.awayTeam.team_logo.url}`
            : "/images/default-logo.png",
        };
      })
      .sort((a, b) => b.matchDate.getTime() - a.matchDate.getTime());
    const matchesByWeek = completedMatches.reduce(
      (acc: Record<number, EnhancedMatch[]>, match) => {
        const week = match.week;
        if (!acc[week]) acc[week] = [];
        acc[week].push(match);
        return acc;
      },
      {}
    );
    const sortedWeeks = Object.keys(matchesByWeek)
      .map(Number)
      .sort((a, b) => b - a);
    return { matchesByWeek, sortedWeeks };
  }, [matchesData, baseUrl]);

  if (isLoading) return <Loader />;
  if (isError || !matchesData?.docs) {
    return <ErrorMessage message="Failed to load results. Please try again." />;
  }

  return (
    <>
      <SEO 
        title="Results"
        description="View the latest results from the Nepal School Football League."
        path="/results"
      />

      
 


      <BreadcrumbSection title="Match Results" breadcrumb="Completed Matches"  />
      <div className="container mx-auto px-4 py-10">
   
      <SeasonHeader title="Match Results" />

        <div className="space-y-8">
          {sortedWeeks.length > 0 ? (
            sortedWeeks.map((week) => (
              <WeekSection
                key={week}
                week={week}
                matches={matchesByWeek[week]}
                navigate={navigate}
              />
            ))
          ) : (
            <SeasonComingSoon season={season} title="Match Results" />
          )}
        </div>

  
      </div>
    </>
  );
};

const WeekSection = ({
  week,
  matches,
  navigate,
}: {
  week: number;
  matches: EnhancedMatch[];
  navigate: any;
}) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between pb-2 border-b border-gray-300">
      <h2 className="text-3xl font-bold text-blue-800">Week {week}</h2>
    </div>
    <div className="space-y-4">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} navigate={navigate} />
      ))}
    </div>
  </div>
);

const MatchCard = ({
  match,
  navigate,
}: {
  match: EnhancedMatch;
  navigate: any;
}) => (
  <div
    className="group relative bg-white rounded-xl shadow-md transition-shadow cursor-pointer border border-gray-100 overflow-hidden bg-gradient-to-r hover:from-black hover:to-[#f013ac] hover:text-white"
    onClick={() => navigate(`/fixture/${match.id}`)}
  >
    <div className="absolute top-1 right-1 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
      COMPLETED
    </div>
    <div className="p-4">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <TeamInfo
          logo={match.homeTeamLogo}
          name={match.homeTeam.team_name}
          align="end"
        />
        <MatchScore match={match} />
        <TeamInfo
          logo={match.awayTeamLogo}
          name={match.awayTeam.team_name}
          align="start"
        />
      </div>
    </div>
  </div>
);

const TeamInfo = ({
  logo,
  name,
  align,
}: {
  logo: string;
  name: string;
  align: "start" | "end";
}) => (
  <div
    className={`flex-1 flex flex-col items-center md:items-${align} mb-4 md:mb-0`}
  >
    <div className="flex items-center">
      {align === "end" && (
        <img
          src={logo}
          alt={name}
          className="w-16 h-16 object-contain mr-3"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/default-logo.png";
          }}
        />
      )}
      <h3 className="text-xl font-bold group-hover:text-white">{name}</h3>
      {align === "start" && (
        <img
          src={logo}
          alt={name}
          className="w-16 h-16 object-contain ml-3"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/default-logo.png";
          }}
        />
      )}
    </div>
  </div>
);

const MatchScore = ({ match }: { match: EnhancedMatch }) => (
  <div className="mx-4 text-center py-2 px-6 min-w-[180px] shadow bg-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
    <div className="text-3xl font-bold flex items-center justify-center">
      <span className="text-blue-800">{match.scoreHome ?? "-"}</span>
      <span className="mx-2">-</span>
      <span className="text-blue-800">{match.scoreAway ?? "-"}</span>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      {format(match.matchDate, "dd MMM yyyy")}
    </div>
    <div className="flex items-center justify-center mt-2 text-sm text-gray-600">
      <FaMapMarkerAlt className="mr-1" />
      <span>{match.venue}</span>
    </div>
  </div>
);

const NoData = ({ message }: { message: string }) => (
  <div className="text-center text-gray-500 py12 flex flex-col items-center justify-center">
    <p className="text-xl font-semibold text-gray-600">{message}</p>
    <p className="text-sm text-gray-400 mt-1">Please check back later.</p>
  </div>
);

export default Results;
