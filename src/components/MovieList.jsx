export default function MovieList({ movies, onDelete }) {
    return (
        <ul className="movie-list">
            {movies.map((m) => (
                <li key={m.title} className="movie-item">
                    <span className="movie-title">{m.title}</span>
                    <span className="movie-genre">{m.genre}</span>
                    <button

                        className="delete-btn"
                        onClick={() => onDelete(m.title)}>

                        Elimina
                    </button>
                </li>

            ))}
        </ul>
    );
}