import { useEffect, useState } from 'react';
import GenreSelect from './GenreSelect';
import MovieList from './MovieList';
import { movies as initialMovies } from '../data/movies';

export default function MovieFilter() {
    const [selectedGenre, setSelectedGenre] = useState('');
    const [movies, setMovies] = useState(initialMovies);
    const [filtered, setFiltered] = useState(movies);
    const [genres, setGenres] = useState([]);


    // Ricavo i generi disponibili all'inizio
    useEffect(() => {
  const unique = movies
    .map(m => m.genre)
    .filter((genre, index, arr) => arr.indexOf(genre) === index);

  setGenres(unique);
}, []);


    // Filtro dinamicamente quando cambia il genere selezionato
    useEffect(() => {
        if (!selectedGenre) {
            setFiltered(movies);
            return;
        }
        setFiltered(movies.filter(m => m.genre === selectedGenre));
    }, [selectedGenre,movies]);

// Funzione per eliminare un film
    const handleDelete = (title) => {
        setMovies(prev => prev.filter(m => m.title !== title));
    };


    return (
        <div className="app-inner">
            <header className="header">
                <h1>Film per Genere</h1>
            </header>


            <div className="controls">
                <GenreSelect
                    genres={genres}
                    value={selectedGenre}
                    onChange={setSelectedGenre}
                />
            </div>


            <MovieList movies={filtered} onDelete={handleDelete} />
        </div>
    );
}