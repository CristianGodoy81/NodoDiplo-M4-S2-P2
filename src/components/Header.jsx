function Header({allMovies, setAllMovies}) {

    const numOfMovies = JSON.parse(localStorage.getItem("watchlist")).length; // Cantidad de peliculas en localStorage

    return (
        <header className="bg-gray-900 text-white p-5 flex flex-col gap-2 justify-between items-center w-full fixed top-0 z-50 md:flex-row">
            <h1 className="text-2xl font-bold">{allMovies ? 'Todas las peliculas' : 'Peliculas guardadas'}</h1>
            <nav className="flex gap-4">
                <button
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200"
                    onClick={()=>{setAllMovies(!allMovies)}} // Intercambiador de estado (true/false)
                >
                    {allMovies ? // Asegura que el texto del boton sea el correcto
                        (numOfMovies === 1 ? // Por cuestiones gramaticales
                            <p className="h-9 flex items-center gap-1">Ver<span className="inline-flex items-center justify-center bg-red-500 text-white text-sm font-bold rounded-full w-8 h-8">{numOfMovies}</span>pelicula guardada</p>
                            :
                            <p className="h-9 flex items-center gap-1">Ver<span className="inline-flex items-center justify-center bg-red-500 text-white text-sm font-bold rounded-full w-8 h-8">{numOfMovies}</span>peliculas guardadas</p>
                        )
                        :
                        <p className="h-9 flex items-center">Ver todas las peliculas</p>
                    }
                </button>
            </nav>
        </header>
    )
}

export default Header