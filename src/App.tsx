import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MoviesPage from './pages/MoviesPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import './App.css';

const App: React.FC = () => {
    return (
        <Router>
            <div className="app-container">
                <Routes>
                    <Route path="/" element={<MoviesPage />} />
                    <Route path="/movie/:id" element={<MovieDetailsPage />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;
