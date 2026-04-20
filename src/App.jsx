import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Series from './pages/Series';
import Film from './pages/Film';
import AdminPage from './pages/AdminPage';
import DaftarSaya from './pages/DaftarSaya';

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(err => console.error("Gagal mengambil data.json:", err));
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/beranda" element={<Home movies={movies} />} />
        <Route path="/series" element={<Series movies={movies} />} />
        <Route path="/film" element={<Film movies={movies} />} />
        <Route path="/daftar-saya" element={<DaftarSaya movies={movies} />} />
        <Route path="/admin" element={<AdminPage movies={movies} setMovies={setMovies} />} />
      </Routes>
    </Router>
  );
}

export default App;
