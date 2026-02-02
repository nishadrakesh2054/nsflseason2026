export interface MatchEvent {
  id: string;
  match: string;
  player: {
    id: string;
    name: string;
    img?: {
      url: string;
    };
  };
  eventType: "goal" | "yellow_card" | "red_card" | "own_goal" | "substitution";

  playerIn?: {
    id: string;
    name: string;
    img?: {
      url: string;
    };
  };

  playerOut?: {
    id: string;
    name: string;
    img?: {
      url: string;
    };
  };
  //   minute: number;
  minute: string;
  teamSelection: {
    id: string;
    team_name: string;
  };
  createdAt: string;
  updatedAt: string;
}
