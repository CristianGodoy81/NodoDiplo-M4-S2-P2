import MovieCard from "./MovieCard"
import movies from '../db/movies.json'

function MovieList({allMovies, refrescar, setRefrescar}) {

    // Agrego una movie a la watchlist en localStorage
    function addToWatchlist(movie) {
        // Recupero la watchlist en localStorage
        const watchlist = JSON.parse(localStorage.getItem('watchlist'));
        // Si la movie no existe en la lista, la agrego
        const exists = watchlist.some(savedMovie => savedMovie.id === movie.id);// Compruebo si la pelicula ya estaba guardada previemante
        if (!exists) {
            watchlist.push(movie);
        }
        // Guardo la watchlist actualizada (o no) en localStorage
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        // Refresco los componentes para que muestren datos actualizados
        setRefrescar(!refrescar);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {movies.map((movie)=>{ // Peliculas almacenadas en la base de datos
                return (
                    <MovieCard movie={movie} buttonAction={addToWatchlist} allMovies={allMovies}/>
                )
            })}
        </div>
    )
}

export default MovieList