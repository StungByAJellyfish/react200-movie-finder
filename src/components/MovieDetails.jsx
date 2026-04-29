import { useParams, useNavigate } from 'react-router-dom';
import React from 'react';

const omdb_endpoint = '/';

export default function MovieDetails() {
    const [movie, setMovie] = React.useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    const goBack = () => navigate(-1);

    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
    const omdb_endpoint = `https://www.omdbapi.com/?apikey=${API_KEY}`;

    React.useEffect(() => {
        const fetchMovie = async () => {
            try {
                const response = await fetch(`${omdb_endpoint}&i=${id}`);
                const data = await response.json();
                setMovie(data);
            } catch (error) {
                console.error('Error fetching movie details:', error);
            }
        };

        fetchMovie();
    }, [id]);

    if (!movie) return <div>Loading...</div>;

    return (
        <div className="movie-details-container">
            <button onClick={goBack} className="button">Go Back</button>

            <div className="details-layout">
                <img src={movie.Poster} alt={movie.Title} className="details-poster" />

                <div className="details-text">
                    <h1><strong>{movie.Title}</strong></h1>
                    <p><strong>Year:</strong> {movie.Year}</p>
                    <p><strong>Rated:</strong> {movie.Rated}</p>
                    <p><strong>Runtime:</strong> {movie.Runtime}</p>
                    <p><strong>Genre:</strong> {movie.Genre}</p>
                    <p className="capitalize"><strong>Type:</strong> {movie.Type}</p>
                    <p><strong>Language:</strong> {movie.Language}</p>
                    <p><strong>Actors:</strong> {movie.Actors}</p>
                    <p><strong>Plot:</strong> {movie.Plot}</p>
                    <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
                </div>
            </div>
        </div>
    );
};
