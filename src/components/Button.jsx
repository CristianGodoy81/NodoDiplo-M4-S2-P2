function Button({movie, buttonAction, allMovies, exists}) {

    // "movie" es la pelicula que esta mostrando la tarjeta donde se encuentra este boton
    // "buttonAction" determina el comportamiento del boton, segun donde se esta usando (MovieList o Watchlist)
    // "allMovies" determina si el boton esta siendo usado en MovieList.jsx o en Watchlist.jsx
    // "exists" determina si la pelicula que muestra la tarjeta, esta o no, en localStorage

    return (
        <button
            className=
                {allMovies ?
                    "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 w-full"
                    :
                    "bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 w-full"
                }
            onClick={()=>{buttonAction(movie)}}//El valor de buttonAction varia segun quien mande la props (MovieList o Watchlist)
        >
            {allMovies ? (exists ? movie.title : `Guardar ${movie.title}`) : `Quitar ${movie.title}`}
        </button >
    )
}

export default Button