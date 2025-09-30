import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../api/api.tsx';
import PosterPreview from "../components/PosterPreview.tsx";
import type { IMovie } from '../models/Movietype.tsx';
import '../styles/MovieDetailsPage.css';

const MovieDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [movie, setMovie] = useState<IMovie | null>(null);

    useEffect(() => {
        if (id) getMovieDetails(id).then(setMovie);
    }, [id]);

    if (!movie) return <p>Loading...</p>;

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : '/placeholder.jpg';

    return (
        <div className="movie-details">
            <div className="movie-poster">
                <PosterPreview src={posterUrl} alt={movie.title}/>
            </div>
            <div className="movie-info">
                <h1 className="movie-title">{movie.title}</h1>
                <p className="overview">{movie.overview}</p>
                <p><strong>Release:</strong> {movie.release_date}</p>
                <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
            </div>
        </div>
    );
};

export default MovieDetailsPage;