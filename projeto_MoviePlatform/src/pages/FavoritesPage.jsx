import '../css/FavoritesPage.css';
import { useMovieContext } from '../contexts/MovieContext';
import {MovieCard} from '../components/MovieCard';

export function FavoritesPage(){

    const {favorites} = useMovieContext();

    if(favorites){
        return (
        <div className='favorites'>
            <h2>Your Favorites</h2>
            <div className='movies-grid'>
            {favorites.map(movie => <MovieCard key={movie.id} movieProp={movie} />)}
            </div>
        </div>
        )
    }

    return(
        <>
            <div className='favorites-empty'>
                <h1>Your Favorites</h1>
                <p>You have no favorite movies yet.</p>
                <p>Start adding some!</p>
            </div>
        </>
    )
}