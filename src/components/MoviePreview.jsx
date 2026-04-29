import { useNavigate } from 'react-router-dom';
import React from 'react';

export default function MoviePreview({ movie }) {
    const navigate = useNavigate();
    
    return (
        <div className="movie-preview">
            {movie.Poster && movie.Poster !== "N/A" && (
                <img src={movie.Poster} alt={movie.Title} className="movie-poster" />
            )}

            <div className="movie-info">
                <h2><strong>{movie.Title}</strong></h2>
                <p className="movie-year">{movie.Year}</p>
                {movie.Plot && movie.Plot !== "N/A" && (
                    <p className="movie-plot">{movie.Plot}</p>
                )}
                <button className="button" onClick={() => navigate(`/movie/${movie.imdbID}`)}>More Details</button>
            </div>
        </div>
    );
};
