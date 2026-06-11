import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Series from './pages/Series';
import Film from './pages/Film';
import AdminPage from './pages/AdminPage';
import DaftarSaya from './pages/DaftarSaya';
import useMovies from './hooks/useMovies';

function App() {
  // Gunakan Custom Hook — tidak ada lagi fetch('/data.json')
  const {
    movies,
    loading,
    error,
    getMovies,
    addMovie,
    updateMovie,
    deleteMovie,
  } = useMovies();

  // Inisialisasi: ambil data dari API saat pertama kali mount
  useEffect(() => {
    getMovies();
  }, [getMovies]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/beranda" element={<Home movies={movies} loading={loading} />} />
        <Route path="/series" element={<Series movies={movies} loading={loading} />} />
        <Route path="/film" element={<Film movies={movies} loading={loading} />} />
        <Route path="/daftar-saya" element={<DaftarSaya movies={movies} loading={loading} />} />
        <Route
          path="/admin"
          element={
            <AdminPage
              movies={movies}
              loading={loading}
              error={error}
              addMovie={addMovie}
              updateMovie={updateMovie}
              deleteMovie={deleteMovie}
              getMovies={getMovies}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
