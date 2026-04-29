import React from 'react';
import MovieContext from '../context/MovieContext';
import MoviePreview from './MoviePreview';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const omdb_endpoint = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export default function Home() {
  const { state, dispatch } = React.useContext(MovieContext);
  const [hasSearched, setHasSearched] = React.useState(false);

  const handleSearch = async () => {
    if (!state.searchTerm.trim()) return;
    setHasSearched(true);
    dispatch({ type: "FETCH_START" });

    try {
      const searchResponse = await fetch(`${omdb_endpoint}&s=${state.searchTerm}`);
      const searchData = await searchResponse.json();

      if (searchData.Response === "False") {
        dispatch({ type: 'FETCH_SUCCESS', payload: [] });
        return;
      }

      const detailedMovies = await Promise.all(
        searchData.Search.map(async (movie) => {
          const detailResponse = await fetch(`${omdb_endpoint}&i=${movie.imdbID}`);
          return await detailResponse.json();
        })
      );

      dispatch({ type: 'FETCH_SUCCESS', payload: detailedMovies });

    } catch (error) {
      dispatch({ type: "FETCH_FAILURE", payload: error.message });
    }
  };

  return (
    <div className="home-container">
      <h1 className="text-4xl font-bold text-center mb-6 tracking-wide">Movie Finder App</h1>
        <input 
          type="text" 
          placeholder="Search by movie title..." 
          value={state.searchTerm} 
          onChange={(e) => dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })} 
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="search-input"
        />
        <button onClick={handleSearch} className="button">Search</button>

        <div className="results-container">
          {state.loading && <p>Loading...</p>}
          {!state.loading && state.movies.length === 0 && hasSearched && <p>No movies were found.  Please search again.</p>}
          {state.movies.length > 0 && state.movies.map((movie) => (
            <MoviePreview key={movie.imdbID} movie={movie} />
          ))}
        </div>
    </div>
  );
}
