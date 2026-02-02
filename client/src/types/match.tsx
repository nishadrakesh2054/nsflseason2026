export interface TeamImage {
  url: string;
  thumbnailURL: string | null;
  alt: string;
  filename: string;
}

export interface Team {
  id: string;
  team_name: string;
  team_logo: TeamImage;
}

export interface PlayerImage {
  url: string;
  thumbnailURL: string | null;
  alt: string;
  filename: string;
}

export interface Player {
  id: string;
  name: string;
  img: PlayerImage;
  position: string;
}

export interface MatchEvent {
  id: string;
  eventType: "goal" | "yellow_card" | "red_card" | "sub_in" | "sub_out";
  minute: number;
  team: Team | string;
  player: Player | string;
}

type Captain = Player;


export interface Match {
  id: string;
  match_date: string;
  week: number;
  venue: string;
  status: string;
  scoreHome: number | null;
  scoreAway: number | null;
  referee: string;
  assistantReferee1: string;
  assistantReferee2: string;
  fourthOfficial: string;
  homeTeam: Team;
  awayTeam: Team;
  homePlayers: Player[];
  awayPlayers: Player[];
  awayPlayersSubstitutes:Player[];
  homePlayersSubstitutes:Player[];
  createdAt: string;
  updatedAt: string;
  matchDate?: Date;
  matchNo: number | null;
  events: MatchEvent[];
  homeCaptain: Captain;
  awayCaptain: Captain;
}

export interface MatchResponse {
  docs: Match[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface MatchDetails extends Match {
  deletedAt: string | null;
}
export interface MatchByIdResponse {
  data: MatchDetails;
}
