import MovieList from "./MovieList"
import Watchlist from "./Watchlist"

function Main({allMovies, refrescar, setRefrescar}) {

    return (
        <main className="bg-blue-900 pt-30 md:pt-20">
            {allMovies ? // El estado de allMovies determina si se renderizan todas las peliculas o solo las guardadas
                <MovieList allMovies={allMovies} refrescar={refrescar} setRefrescar={setRefrescar}/> // Todas las peliculas
                :
                <Watchlist allMovies={allMovies} refrescar={refrescar} setRefrescar={setRefrescar}/> // Peliculas guardadas
            }
        </main>
    )
}

export default Main