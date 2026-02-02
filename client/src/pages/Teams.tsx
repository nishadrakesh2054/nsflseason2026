import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaHome, FaUserTie } from "react-icons/fa";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useGetTeamsQuery } from "../services/team";
import { format } from "date-fns";
import SEO from "../components/SEO";
import { useSeason } from "../context/SeasonContext";
import { getApiBySeason } from "../utils/getApiBySeason";
import SeasonHeader from "../components/SeasonHeader";
import SeasonComingSoon from "../components/SeasonComingSoon";
import BreadcrumbSection from "../components/BreadcrumbSection";

const Teams: React.FC = () => {
  const { season } = useSeason();
  const navigate = useNavigate();
  const { data: teamsData, isLoading, isError } = useGetTeamsQuery(season);

  // Get base URL for images based on season
  const baseUrl = getApiBySeason(season);

  const teams = useMemo(() => teamsData?.docs || [], [teamsData]);

  if (isLoading) return <Loader />;
  if (isError || !teamsData?.docs) {
    return <ErrorMessage message="Failed to load teams. Please try again." />;
  }

  return (
    <>
      <SEO 
        title="Teams"
        description="Explore all teams participating in the Nepal School Football League."
        path="/teams"
      />

      <BreadcrumbSection title="NSFL Teams" breadcrumb="Teams" highlightColor="text-[#f013ac]" />
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen py-12">
        <div className="container mx-auto px-4">
          <SeasonHeader title="Explore Teams" />
          {/* Teams Grid */}
          {teams.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {teams.map((team) => (
                <TeamCard key={team.id} team={team} navigate={navigate} baseUrl={baseUrl} />
              ))}
            </div>
          ) : (
            <SeasonComingSoon season={season} title="Teams" />
          )}
        </div>
      </div>
    </>
  );
};




const TeamCard = ({ team, navigate, baseUrl }: { team: any; navigate: any; baseUrl: string }) => (
  <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
    {/* Team Header with Gradient */}
    <div className="bg-gradient-to-r from-gray-500 to-gray-900 py-4 px-2 relative overflow-hidden ">
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full"></div>
      <div className="absolute -right-5 -top-5 w-20 h-20 bg-white/20 rounded-full"></div>
      <div className="flex justify-center mb-4 relative z-10  ">
        <img
          src={
            team.team_logo?.url
              ? `${baseUrl}${team.team_logo.url}`
              : "/user.png"
          }
          alt={team.team_logo?.alt || `Logo of ${team.team_name}`}
          className="w-32 h-32 object-contain drop-shadow-lg "
        />
      </div>
      <h2 className="text-xl font-bold text-white text-center relative z-10 ">
        {team.team_name}
      </h2>
    </div>
    {/* Team Details */}
    <div className="p-6">
      <div className="space-y-1">
        {/* Founded */}
        <DetailRow
          icon={<FaCalendarAlt className="text-blue-500 mt-1 flex-shrink-0 " />}
          label="Established"
          value={
            team.foundedYear
              ? format(new Date(team.foundedYear), " yyyy")
              : "N/A"
          }
        />
        {/* Stadium */}
        <DetailRow
          icon={<FaHome className="text-blue-500 mt-1 flex-shrink-0" />}
          label="Location"
          value={team.stadium || "N/A"}
        />
        {/* Coach */}
        <DetailRow
          icon={<FaUserTie className="text-blue-500 mt-1 flex-shrink-0" />}
          label="Team Manager"
          value={team.team_manager || "N/A"}
        />
      </div>
      {/* Button */}
      <button
        onClick={() => navigate(`/teams/${team.id}`)}
        className="mt-8 w-fit bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-pink-600 text-white py-2 px-6 text-lg font-semibold rounded-lg transition-all duration-300 flex items-center justify-center group"
      >
        <span>View Details</span>
        <svg
          className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </button>
    </div>
  </div>
);

const DetailRow = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex items-start">
    {icon}
    <div className="ml-3 flex flex-column items-center gap-2">
      <p className="text-sm text-gray-500">{label}:</p>
      <p className="text-gray-600 font-medium">{value}</p>
    </div>
  </div>
);

export default Teams;
