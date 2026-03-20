import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

import { useState } from 'react'

function App() {

    // ¿Debo aprender useContext?

    // Este estado determina si se renderizan todas las peliculas o solo las guardadas
    const [allMovies, setAllMovies] = useState(true); // true=todas, false=watchlist
    // Este estado me ayuda a mantener la informacion en pantalla actualizada
    const [refrescar, setRefrescar] = useState(true);

    // Recupero una watchlist guardada en localStorage (si existe)
    const savedWatchlist = localStorage.getItem("watchlist") || JSON.stringify([]);
    // Creo la watchlist en localStorage (necesito garantizar que siempre exista)
    localStorage.setItem('watchlist', savedWatchlist);

    return (
        <div className="bg-blue-900 flex flex-col items-center">
            <Header allMovies={allMovies} setAllMovies={setAllMovies}/>
            <Main allMovies={allMovies} refrescar={refrescar} setRefrescar={setRefrescar}/>
            <Footer />
        </div>
  )
}

export default App