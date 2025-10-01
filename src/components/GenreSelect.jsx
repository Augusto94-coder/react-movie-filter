
export default function GenreSelect(props) {

    const {genres,value, onChange} = props;


    return (
        <label className="genre-select">
            <span>Genere:</span>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                
            >
                <option value="">Tutti</option>
                {genres.map((g) => (
                    <option key={g} value={g}>{g}</option>
                ))}
            </select>
        </label>
    );
}