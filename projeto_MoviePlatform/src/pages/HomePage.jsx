import { useState, useEffect } from 'react';
import '../css/HomePage.css';
import {getPopularMovies, getSearchedMovie} from '../services/api';
import {MovieCard} from '../components/MovieCard';

export function HomePage(){

    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const loadPopularMovies = async() => {
            
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.log(error)
                setError('Failed to fetch popular movies');
            } finally {
                setLoading(false);
            }
        }

        loadPopularMovies();
    }, []);
    
    async function handleSearch(event) {
        event.preventDefault();
        if (!searchQuery.trim()) return;
        if(loading) return;

        setLoading(true);

        try{
            const searchResults = await getSearchedMovie(searchQuery);
            setMovies(searchResults);
            setError(null);
        }catch(error){
            console.log(error)
            setError("Failed to search movies")
        }finally{
            setLoading(false)
        }

        setSearchQuery('')
    }

    return(
        <>
            <div className='home'>

                <form onSubmit={handleSearch} className='search-form'>
                    
                    <input 
                    className='search-input' 
                    type="text" 
                    placeholder='Search for a movie'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} 
                    />

                    <button type='submit' className='search-button'>Search</button>

                </form>

                { error && <div className='error-message'>{error}</div> }

                {loading ? <div className='loading'>Loading...</div> : 
                <div className='movies-grid'>
                    {movies.map(movie => 
                    <MovieCard key={movie.id} 
                    movieProp={movie} />)}
                </div>
                }
            </div>
        </>
    )
}