import Button from "./Button";

function MovieCard({movie, buttonAction, allMovies}) {

    // "movie" es la pelicula que esta mostrando la tarjeta
    // "buttonAction" determina el comportamiento del boton, segun donde se esta usando (MovieList o Watchlist)
    // "allMovies" determina si el boton esta siendo usado en MovieList.jsx o en Watchlist.jsx

    // "exists" determina si la pelicula que muestra la tarjeta, esta o no, en localStorage
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));// Recupero la watchlist
    const exists = watchlist.some(savedMovie => savedMovie.id === movie.id);// Verifico si la pelicula ya estaba guardada

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col max-w-sm mx-auto h-105 w-75 transition-transform hover:scale-105">
            <img src={movie.image} alt={movie.title} className="w-full object-cover rounded-t-xl grow" style={{minHeight:0}} />
            <div className="bg-blue-900">
                <Button movie={movie} buttonAction={buttonAction} allMovies={allMovies} exists={exists}/>
            </div>
        </div>
  )
}

export default MovieCard