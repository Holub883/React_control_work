import React from 'react';
import '../styles/PosterPreview.css';

interface IProps {
    src: string | null;
    alt: string;
}

const PosterPreview: React.FC<IProps> = ({ src, alt }) => {
    return (
        <div className="poster-container">
            {src ? (
                <img src={`https://image.tmdb.org/t/p/w500${src}`} alt={alt} />
            ) : (
                <div className="poster-placeholder">No Image</div>
            )}
        </div>
    );
};

export default PosterPreview;
