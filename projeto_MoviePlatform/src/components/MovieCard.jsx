import '../css/MovieCard.css';
import { useMovieContext } from '../contexts/MovieContext';

export function MovieCard({movieProp}){

    const {isFavorite, addFavorites, removeFavorite} = useMovieContext();

    const favorite = isFavorite(movieProp.id)

    function onFavoriteMovie(e) {
        e.preventDefault()

        if(favorite) removeFavorite(movieProp.id);
        else addFavorites(movieProp);
    }

    return(
        <>
            <div className='movie-card'>
                <div className='movie-poster'>
                    <img src={`https://image.tmdb.org/t/p/w500${movieProp.poster_path}`} alt={movieProp.title} />
                    <div className='movie-overlay'>
                        <button className={`movie-favorite-btn ${favorite ? 'active' : ''}`} onClick={onFavoriteMovie}>🤍</button>
                    </div>
                </div>

                <div className='movie-info'>
                    <h3>{movieProp.title}</h3>
                    <p>{movieProp.release_date?.split("-")[0]}</p>
                </div>

            </div>
        </>
    )
}