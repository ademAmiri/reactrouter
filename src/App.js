import React, { useState } from "react";
import { Routes, Route, Link, useNavigate, useParams } from "react-router-dom";

// Filter Component (بسيط)
const Filter = ({ setTitleFilter, setRateFilter }) => (
  <div>
    <input
      type="text"
      placeholder="Search by title"
      onChange={(e) => setTitleFilter(e.target.value)}
    />
    <input
      type="number"
      placeholder="Filter by rating"
      onChange={(e) => setRateFilter(Number(e.target.value))}
    />
  </div>
);

// MovieList Component
const MovieList = ({ movies }) => {
  const navigate = useNavigate();
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {movies.map((movie, index) => (
        <div
          key={index}
          style={{ cursor: "pointer", border: "1px solid black", padding: "10px" }}
          onClick={() => navigate(`/movie/${index}`)}
        >
          <img src={movie.posterURL} alt={movie.title} width="150" />
          <h3>{movie.title}</h3>
          <p>Rating: {movie.rating}</p>
        </div>
      ))}
    </div>
  );
};

// Movie Description Page
const MovieDescription = ({ movies }) => {
  const { id } = useParams();
  const movie = movies[id];
  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      {movie.trailer && (
        <iframe
          width="560"
          height="315"
          src={movie.trailer}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      )}
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
};

// Home Page (with Filter, Add Movie, MovieList)
const Home = ({ movies, setMovies }) => {
  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailer: "",
  });

  const addMovie = () => {
    if (!newMovie.title || !newMovie.posterURL) return alert("Fill all fields!");
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0, trailer: "" });
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= rateFilter
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie App</h1>
      <Filter setTitleFilter={setTitleFilter} setRateFilter={setRateFilter} />

      <h2>Add Movie</h2>
      <input
        type="text"
        placeholder="Title"
        value={newMovie.title}
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        value={newMovie.description}
        onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={newMovie.posterURL}
        onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
      />
      <input
        type="text"
        placeholder="Trailer URL (embed)"
        value={newMovie.trailer}
        onChange={(e) => setNewMovie({ ...newMovie, trailer: e.target.value })}
      />
      <input
        type="number"
        placeholder="Rating"
        value={newMovie.rating}
        onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
      />
      <button onClick={addMovie}>Add</button>

      <hr />
      <MovieList movies={filteredMovies} />
    </div>
  );
};

// App Component with Routes
function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief enters people's dreams.",
      posterURL: "https://m.media-amazon.com/images/I/51s+UqYp-4L._AC_.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      title: "Interstellar",
      description: "A journey through space and time.",
      posterURL: "https://m.media-amazon.com/images/I/81kGkKDF5+L._AC_SY679_.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
  ]);

  return (
    <Routes>
      <Route path="/" element={<Home movies={movies} setMovies={setMovies} />} />
      <Route path="/movie/:id" element={<MovieDescription movies={movies} />} />
    </Routes>
  );
}

export default App;
