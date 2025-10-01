export default function MovieList({ movies }) {
    return (
        <ul className="movie-list">
            {movies.map((m) => (
                <li key={m.title} className="movie-item">
                    <span className="movie-title">{m.title}</span>
                    <span className="movie-genre">{m.genre}</span>
                </li>
            ))}
        </ul>
    );
}