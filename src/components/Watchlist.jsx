import MovieCard from "./MovieCard"

function Watchlist({allMovies, refrescar, setRefrescar}) {

    // Solo peliculas en la watchlist
    const movies = JSON.parse(localStorage.getItem("watchlist"));

    // Elimino una movie de la watchlist en localStorage
    function removeFromWatchlist(movie) {
        const indice = movies.findIndex(element => element.id === movie.id);// Determino el indice a eliminar
        if (indice !== -1) {
            movies.splice(indice, 1);// Elimino la movie
        }
        // Actualizo la watchlist en localStorage
        localStorage.setItem("watchlist", JSON.stringify(movies));
        // Refresco el componente para mostrar la watchlist actualizada
        setRefrescar(!refrescar);
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {movies.length === 0 ?
                <h2 className="text-2xl font-bold text-white p-20">Lista vacia</h2>
                :
                (movies.map((movie)=>{ // Peliculas almacenadas en localStorage
                    return (
                        <MovieCard movie={movie} buttonAction={removeFromWatchlist} allMovies={allMovies}/>
                    )
                }))
            }
        </div>
    )
}

export default Watchlist