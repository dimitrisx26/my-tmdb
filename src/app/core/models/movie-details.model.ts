export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetails {
  id: number;
  title: string;
  release_date?: string;
  runtime?: number;
  poster_path?: string;
  tagline?: string;
  overview?: string;
  genres?: Genre[];
  status?: string;
  vote_average: number;
  vote_count: number;
  budget: number;
  revenue: number;
  spoken_languages?: { iso_639_1?: string; name?: string; english_name: string }[];
}
