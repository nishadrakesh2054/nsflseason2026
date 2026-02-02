import React, { useMemo } from "react";

import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
const BASE_URL = import.meta.env.VITE_API_BASE_URL_2025 || "https://api.nepalschoolfootballleague.com";
import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import { useGetTablesQuery } from "../services/table";
import { useSeason } from '../context/SeasonContext';
import SeasonDropdown from "../components/SeasonDropdown";
import SeasonHeader from "../components/SeasonHeader";
import SeasonComingSoon from "../components/SeasonComingSoon";
import BreadcrumbSection from "../components/BreadcrumbSection";


const Table = () => {
  const { season } = useSeason();
  const navigate = useNavigate();
  const { data: tablesData, isLoading, isError } = useGetTablesQuery(season);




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




  if (isLoading) return <Loader />;
  if (isError || !tablesData?.docs) {
    return <ErrorMessage message="Failed to load tables. Please try again." />;
  }

  const handleRowClick = (id: string) => {
    navigate(`/teams/${id}`);
  };

  return (
    <>
      <SEO 
        title="League Table"
        description="Check the current league table and team standings."
        path="/table"
      />

      <BreadcrumbSection title="NSFL League Standings" breadcrumb="League Table" />
      <div className="container mx-auto px-4 py-10">
        <SeasonHeader title="League Table" />
        {tables.length > 0 ? (
          <>
            <div className="container mx-auto px-4 pb-10 ">
              <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                  <LeagueTable tables={tables} handleRowClick={handleRowClick} />
                </div>
              </div>
            </div>
            <FormGuide />
          </>
        ) : (
          <SeasonComingSoon season={season} title="League Table" />
        )}
      </div>
    </>
  );
};

const SectionHeader: React.FC = () => (
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
    <h2 className="text-2xl md:text-3xl font-bold text-[#f013ac] tracking-tight relative uppercase">
      League Table
      <div className="absolute -bottom-4  transform  w-32 h-1 bg-gradient-to-r from-[#f013ac] to-[#000000] rounded-full"></div>
    </h2>

    <div className="mt-8 sm:mt-0">
      <SeasonDropdown />
    </div>
  </div>
);

const LeagueTable = ({
  tables,
  handleRowClick,
}: {
  tables: any[];
  handleRowClick: (id: string) => void;
}) => (
  <table className="min-w-full divide-y divide-gray-200">
    <thead className="bg-black">
      <tr>
        {/* <th className="pl-8 pr-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white">
          Position
        </th> */}
        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white">
          Team
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          Played
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          Won
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          Drawn
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          Lost
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          GF
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          GA
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          GD
        </th>
        <th className="px-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          Points
        </th>
        <th className="pr-8 pl-4 py-4 text-center text-xs font-medium uppercase tracking-wider text-white">
          Form
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-100">
      {tables.length > 0 ? (
        tables.map((team) => (
          <TableRow key={team.id} team={team} handleRowClick={handleRowClick} />
        ))
      ) : (
        <tr>
          <td colSpan={11} className="text-center text-gray-500 py-8">
            No league standings available yet.
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

const TableRow = ({
  team,
  handleRowClick,
}: {
  team: any;
  handleRowClick: (id: string) => void;
}) => (
  <tr
    onClick={() => handleRowClick(team.team.id)}
    className="transition-all duration-150 cursor-pointer hover:bg-blue-50/60 active:bg-blue-100/30"
  >
    <td className="px-6 py-5 whitespace-nowrap">
      <div className="flex items-center gap-3">
        <img
          src={
            team.team?.team_logo?.url
              ? `${BASE_URL}${team.team.team_logo.url}`
              : "/default-team.png"
          }
          alt={team.team?.team_name || "Unknown Team"}
          className="w-12 h-12  object-contain  bg-white p-0.5"
        />
        <span className="font-medium text-gray-800 text-base sm:text-base">
          {team.team.team_name}
        </span>
      </div>
    </td>
    <td className="px-4 py-5 text-center text-gray-600">{team.played}</td>
    <td className="px-4 py-5 text-center font-semibold text-gray-900">
      {team.won}
    </td>
    <td className="px-4 py-5 text-center text-gray-600">{team.drawn}</td>
    <td className="px-4 py-5 text-center text-gray-600">{team.lost}</td>
    <td className="px-4 py-5 text-center font-semibold text-gray-900">
      {team.goalsFor}
    </td>
    <td className="px-4 py-5 text-center text-gray-600">{team.goalsAgainst}</td>
    <td className="px-4 py-5 text-center font-semibold">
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
    <td className="px-4 py-5 text-center">
      <span className="font-bold text-gray-900 bg-blue-100/60 px-3 py-1.5 rounded-lg">
        {team.points}
      </span>
    </td>
    <td className="pr-8 pl-4 py-5 text-center">
      <div className="flex items-center justify-center gap-1">
        {team.form && renderFormIndicator(team.form)}
      </div>
    </td>
  </tr>
);

function renderFormIndicator(form: string[]) {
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
}

const FormGuide = () => (
  <div className="mt-8 p-4 bg-gray-50 rounded-lg">
    <h3 className="font-semibold text-gray-800 mb-3">Form Guide</h3>
    <div className="flex space-x-6">
      <div className="flex items-center">
        <span className="w-4 h-4 bg-green-500 rounded-full mr-2"></span>
        <span className="text-sm">Win</span>
      </div>
      <div className="flex items-center">
        <span className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></span>
        <span className="text-sm">Draw</span>
      </div>
      <div className="flex items-center">
        <span className="w-4 h-4 bg-red-500 rounded-full mr-2"></span>
        <span className="text-sm">Loss</span>
      </div>
    </div>
  </div>
);

export default Table;