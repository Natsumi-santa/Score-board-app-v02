export interface Team {
  id: string;
  name: string;
  logo_url: string | null;
}

export interface MatchScore {
  id: string;
  match_number: number;
  team_id: string;
  kills: number;
  placement: number;
}

export interface TeamStats {
  team: Team;
  totalKills: number;
  placementPoints: number;
  booyahs: number;
  totalScore: number;
  rank?: number;
}
