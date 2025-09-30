import React from 'react';
import type {IGenre} from '../models/Movietype.tsx'
import '../styles/GenreBadge.css';
interface IProps {
    genreId: number;
    genres: IGenre[];
}

const GenreBadge: React.FC<IProps> = ({ genreId, genres }) => {
    const genre = genres.find(g => g.id === genreId);
    if (!genre) return null;
    return <span className="badge bg-secondary m-1">{genre.name}</span>;
};

export default GenreBadge;
