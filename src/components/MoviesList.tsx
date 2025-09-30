import React from 'react';
import MoviesListCard from './MoviesListCard';
import type { IMovie, IGenre } from '../models/Movietype.tsx';
import '../styles/MoviesList.css';

interface IProps {
    movies: IMovie[];
    genres: IGenre[];
}

const MoviesList: React.FC<IProps> = ({ movies, genres }) => {
    return (
        <div className="movies-grid">
            {movies.map(movie => (
                <MoviesListCard key={movie.id} movie={movie} genres={genres} />
            ))}
        </div>
    );
};

export default MoviesList;
