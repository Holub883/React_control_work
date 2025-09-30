import React from 'react';
import '../styles/Pagination.css';

interface IProps {
    currentPage: number;
    onPageChange: (newPage: number) => void;
    totalPages?: number;
}

const Pagination: React.FC<IProps> = ({ currentPage, onPageChange, totalPages = 10 }) => {
    const pageNumbers = [];

    // формуємо масив сторінок навколо поточної
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="pagination">
            <button
                className="pagination-btn"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Previous
            </button>

            {pageNumbers.map((num) => (
                <button
                    key={num}
                    className={`pagination-btn ${num === currentPage ? 'active' : ''}`}
                    onClick={() => onPageChange(num)}
                >
                    {num}
                </button>
            ))}

            <button
                className="pagination-btn"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;

