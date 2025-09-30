import axios from 'axios';
import type { IMovie, IGenre } from '../models/Movietype.tsx'

const BASE_URL = 'https://api.themoviedb.org/3';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MjBlOGU1NWM1ZjY4ZjVkMGIwMTZlNWNkZmZhYTU2MSIsIm5iZiI6MTc1OTA3ODI5NS4yODE5OTk4LCJzdWIiOiI2OGQ5Njc5NzBjZWY3MTdjOTJiNDE1OTkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.maRNwhtt-FFMCCzJ46Clb8uIY16neGM55NS3IpnQHks';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
        'Content-Type': 'application/json;charset=utf-8',
    },
});

export const getMovies = async (genreId: string = '', query: string = '', page: number = 1): Promise<IMovie[]> => {
    let url = `/discover/movie?language=en-US&page=${page}`;
    if (genreId) url += `&with_genres=${genreId}`;
    if (query) url = `/search/movie?query=${query}&page=${page}`;

    const response = await api.get(url);
    return response.data.results;
};

export const getGenres = async (): Promise<IGenre[]> => {
    const response = await api.get('/genre/movie/list?language=en-US');
    return response.data.genres;
};

export const getMovieDetails = async (movieId: string | number) => {
    const response = await api.get(`/movie/${movieId}?language=en-US`);
    return response.data;
};
