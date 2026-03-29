export interface Player {
  _id: string;
  name: string;
  role: "Batsman" | "Bowler" | "All-rounder" | "Wicket-keeper";
  age: number;
  matches: number;
  runs?: number;
  wickets?: number;
}

export interface Match {
  _id: string;
  teamA: string;
  teamB: string;
  date: string;
  venue: string;
  result?: string;
  status: "upcoming" | "live" | "completed";
}

export interface NewsArticle {
  _id: string;
  title: string;
  summary: string;
  publishedAt: string;
}