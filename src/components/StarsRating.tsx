import React from "react";
import '../styles/StarsRating.css';
interface iProps {
    rating: number; // значення від 0 до 5
}

const StarsRating: React.FC<iProps> = ({ rating }) => {
    const totalStars = 5;

    return (
        <div style={{ color: "gold", fontSize: "20px" }}>
            {Array.from({ length: totalStars }, (_, index) => (
                <span key={index}>
          {index < Math.round(rating) ? "★" : "☆"}
        </span>
            ))}
        </div>
    );
};

export default StarsRating;
