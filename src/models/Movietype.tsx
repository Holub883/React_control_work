export interface IMovie{
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
    genre_ids: number[];
}
export interface IGenre{
    id: number;
    name: string;
}