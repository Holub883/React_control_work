import React, { useEffect, useState } from 'react';
import { getMovies, getGenres } from '../api/api.tsx';
import Header from '../components/Header';
import MoviesList from '../components/MoviesList';
import Pagination from '../components/Pagination';
import type { IMovie, IGenre } from '../models/Movietype.tsx';
import '../styles/MoviesPage.css';

const MoviesPage: React.FC = () => {
    const [movies, setMovies] = useState<IMovie[]>([]);
    const [genres, setGenres] = useState<IGenre[]>([]);
    const [selectedGenre, setSelectedGenre] = useState<string>('');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    useEffect(() => {
        getGenres().then(setGenres);
    }, []);

    useEffect(() => {
        getMovies(selectedGenre, search, page).then(setMovies);
    }, [selectedGenre, search, page]);

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    return (
        <div className="movies-page">
            <Header onSearch={setSearch} />

            <div className="genres-filter">
                <button
                    className={!selectedGenre ? 'active' : ''}
                    onClick={() => setSelectedGenre('')}
                >
                    All
                </button>
                {genres.map(g => (
                    <button
                        key={g.id}
                        className={selectedGenre === String(g.id) ? 'active' : ''}
                        onClick={() => setSelectedGenre(String(g.id))}
                    >
                        {g.name}
                    </button>
                ))}
            </div>

            <MoviesList movies={movies} genres={genres} />

            <Pagination currentPage={page} onPageChange={handlePageChange} />
        </div>
    );
};

export default MoviesPage;

