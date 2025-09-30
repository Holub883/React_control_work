import React from 'react';
import '../styles/MoviesListCard.css';
import PosterPreview from './PosterPreview';
import StarsRating from './StarsRating';
import GenreBadge from './GenreBadge.tsx';
import { Link } from 'react-router-dom';
import type { IMovie, IGenre } from '../models/Movietype.tsx';

interface IProps {
    movie: IMovie;
    genres: IGenre[];
}

const MoviesListCard: React.FC<IProps> = ({ movie, genres }) => {
    return (
        <div className="movie-card">
            <Link to={`/movie/${movie.id}`}>
                <PosterPreview src={movie.poster_path} alt={movie.title} />
            </Link>
            <div className="card-body">
                <h5 className="movie-title">{movie.title}</h5>
                <StarsRating rating={movie.vote_average / 2} />
                <div className="genre-badges">
                    {movie.genre_ids?.map(id => (
                        <GenreBadge key={id} genreId={id} genres={genres} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MoviesListCard;

