import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaFutbol, FaUser, FaRegCreditCard } from "react-icons/fa";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useGetTeamByIdQuery } from "../services/team";
import { useGetPlayersByTeamIdQuery } from "../services/players";
import { MdSportsSoccer, MdEmojiEvents } from "react-icons/md";
const BASE_URL = import.meta.env.VITE_API_BASE_URL_2025 || "https://api.nepalschoolfootballleague.com";
import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { format, differenceInYears } from "date-fns";
import { Team } from "../types/team";
import SEO from "../components/SEO";
import { useSeason } from "../context/SeasonContext";
import BreadcrumbSection from "../components/BreadcrumbSection";

const statCards = [
  {
    title: "Appearances",
    key: "appearance",
    icon: FaUser,
    color: "bg-gradient-to-r from-blue-500 to-blue-400",
  },
  {
    title: "Goals",
    key: "goals",
    icon: FaFutbol,
    color: "bg-gradient-to-r from-green-500 to-green-400",
  },
  {
    title: "Cleansheets",
    key: "cleansheet",
    icon: MdEmojiEvents,
    color: "bg-gradient-to-r from-purple-500 to-purple-400",
  },
  {
    title: "Yellow Cards",
    key: "yellowcards",
    icon: FaRegCreditCard,
    color: "bg-gradient-to-r from-yellow-500 to-yellow-400",
  },
  {
    title: "Red Cards",
    key: "redcards",
    icon: FaRegCreditCard,
    color: "bg-gradient-to-r from-red-500 to-red-400",
  },
] as const;

type PlayerStatKey = (typeof statCards)[number]["key"];

const personalInfo = [
  {
    label: "Date of Birth",
    value: (player: any) => {
      if (!player.dateofbirth) return "N/A";
      const date = new Date(player.dateofbirth);
      return isNaN(date.getTime()) ? "N/A" : format(date, "dd-MM-yyyy");
    },
  },
  //   {
  //     label: "Age",
  //     value: (player: any) => {
  //       if (!player.dateofbirth) return "N/A";
  //       const dob = new Date(player.dateofbirth);
  //       return isNaN(dob.getTime())
  //         ? "N/A"
  //         : `${differenceInYears(new Date(), dob)} yrs`;
  //     },
  //   },

  {
    label: "Nationality",
    value: (player: any) => player.nationality,
  },
  {
    label: "Height",
    value: (player: any) =>
      `${player.height?.feet} ft ${player.height?.inches} in`,
  },
  {
    label: "Weight",
    value: (player: any) => `${player.weight.value} KG`,
  },
];

type StatCardProps = {
  title: string;
  value: number | string;
  icon: IconType;
  color: string;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  color,
}) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className={`p-4 rounded-xl ${color} text-white flex items-center justify-between shadow-lg`}
  >
    <div>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
    <Icon className="w-8 h-8 opacity-80" />
  </motion.div>
);

const PlayerDetails = () => {
  const { teamId, playerId } = useParams<{
    teamId: string;
    playerId: string;
  }>();
  const navigate = useNavigate();
  const { season } = useSeason();

  const {
    data: teamResponse,
    isLoading,
    isError,
  } = useGetTeamByIdQuery(
    { season, id: teamId || "" },
    { skip: !teamId }
  );

  const { data: playersByTeamResponse } = useGetPlayersByTeamIdQuery(
    { season, teamId: teamId || "" },
    { skip: !teamId }
  );

  const team = teamResponse as Team;
  const player =
    team?.players?.find((p) => p.id === playerId) ??
    playersByTeamResponse?.docs?.find((p) => p.id === playerId);

  if (isLoading) return <Loader />;
  if (isError) return <ErrorMessage message="Failed to load player details" />;

  if (!team || !player) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Player not found</h1>
          <button
            onClick={() => navigate("/teams")}
            className="mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg shadow-lg border"
          >
            Back to Teams
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${player.name} - Player Details`}
        description="Learn more about your favorite NSFL players."
        path={`/teams/${teamId}/players/${playerId}`}
      />


      
      <BreadcrumbSection 
        title="Players"
        breadcrumbs={[
          { label: "Teams", href: "/teams" },
          { label: player.name }
        ]}
        highlightColor="text-pink-700"
      />

      <div className="bg-gray-50 ">
        <div className="container mx-auto px-4 py-10">
          <button
            onClick={() => navigate(`/teams/${team.id}`)}
            className="flex items-center text-blue-700 hover:text-blue-900 mb-6 shadow-lg rounded-lg px-4 py-2"
          >
            <FaArrowLeft className="mr-2" /> Back to Team
          </button>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Player Header */}
            <div className="bg-gradient-to-r from-pink-700 to-gray-800 p-6 text-white">
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-40 h-40 rounded-full bg-[#ffffff] p-2 mb-6 md:mb-0 md:mr-8 ">
                  <img
                    src={`${BASE_URL}/${player.img.url}`}
                    alt={player.name}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div>
                  <div className="flex items-center">
                    <img
                      src={`${BASE_URL}/${team.team_logo.url}`}
                      alt={team.team_name}
                      className="w-8 h-8 mr-2"
                    />
                    <span>{team.team_name}</span>
                  </div>
                  <h1 className="text-2xl font-bold uppercase ">{player.name}</h1>
                  <p className="uppercase">Jesrey no:&nbsp;  {player.jersey}</p>
             
                <p className="uppercase">position :&nbsp;{player.position}</p>
              
             
                  <p className="uppercase">
                    Age :{" "}
                    {player.dateofbirth
                      ? `${differenceInYears(
                          new Date(),
                          new Date(player.dateofbirth)
                        )} yrs`
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Player Content */}
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: NSFL Records */}
                <div className="md:col-span-2">
                  <h2 className="text-xl font-bold mb-4 flex items-center">
                    <MdSportsSoccer className="mr-2 text-blue-700 uppercase" /> NSFL
              STATS
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {statCards.map((stat) => (
                      <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={player[stat.key as PlayerStatKey]}
                        icon={stat.icon}
                        color={stat.color}
                      />
                    ))}
                  </div>
                </div>

                {/* Right Column */}
                <div>
                  <h2 className="text-xl font-bold mb-4 flex items-center uppercase">
                    <FaUser className="mr-2 text-blue-700 " /> Personal Info
                  </h2>
                  <div className="space-y-6">
                    <div className=" ">
                      {personalInfo.map((info) => (
                        <div key={info.label} className="flex gap-2">
                          <h3 className="text-sm font-medium text-gray-500 uppercase">
                            {info.label} :
                          </h3>
                          <p className="text-base text-gray-800 uppercase">
                            {info.value(player)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlayerDetails;
