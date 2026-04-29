import { createContext, useReducer } from "react";

const MovieContext = createContext();

const initialState = {
    loading: false,
    error: null,
    searchTerm: "",
    movies: [],
};

const movieReducer = (state, action) => {
    switch (action.type) {
        case "SET_SEARCH_TERM":
            return {
                ...state,
                searchTerm: action.payload,
            };
        case "FETCH_START":
            return {
                ...state,
                loading: true,
                error: null,
            };
        case "FETCH_SUCCESS":
            return {
                ...state,
                loading: false,
                movies: action.payload,
            };
        case "FETCH_FAILURE":
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        default:
            return state;
    }
};

export const MovieProvider = ({ children }) => {
    const [state, dispatch] = useReducer(movieReducer, initialState);

    return (
        <MovieContext.Provider value={{ state, dispatch }}>
            {children}
        </MovieContext.Provider>
    );
};

export default MovieContext;