import { useState, useCallback } from 'react';
import axiosInstance from '../services/api/axiosInstance';

// ─────────────────────────────────────────────────────────────────────────────
// TRANSFORMASI: MockAPI → UI
// Mengkonversi tipe data dari MockAPI ke format yang dipakai form & tampilan
// ─────────────────────────────────────────────────────────────────────────────
const normalizeMovie = (raw) => ({
  ...raw,

  // boolean true = "film", false = "series"
  category: raw.category === true  ? 'film'
           : raw.category === false ? 'series'
           : raw.category ?? 'film',   // fallback jika sudah string

  // boolean true = "poster", false = "wide"
  type: raw.type === true  ? 'poster'
      : raw.type === false ? 'wide'
      : raw.type ?? 'poster',          // fallback jika sudah string

  // number → string dengan satu desimal, misal 4 → "4.0"
  rating: raw.rating !== undefined && raw.rating !== ''
    ? parseFloat(raw.rating).toFixed(1)
    : '',

  // episodes: pastikan string (form pakai input text/number)
  episodes: raw.episodes !== undefined ? String(raw.episodes) : '',

  // date string → ambil 4 digit tahun saja, misal "2023-05-12T..." → "2023"
  releaseYear: raw.releaseYear
    ? String(new Date(raw.releaseYear).getFullYear() || raw.releaseYear).slice(0, 4)
    : '',

  // imageSrc & yang lain tetap apa adanya
  imageSrc:    raw.imageSrc    ?? '',
  title:       raw.title       ?? '',
  genre:       raw.genre       ?? '',
  description: raw.description ?? '',
  badge:       raw.badge       ?? '',
});

// ─────────────────────────────────────────────────────────────────────────────
// TRANSFORMASI: UI/Form → MockAPI
// Mengkonversi nilai form sebelum dikirim ke API (POST / PUT)
// ─────────────────────────────────────────────────────────────────────────────
const serializeMovie = (formData) => ({
  ...formData,

  // "film" → true, "series" → false
  category: formData.category === 'film',

  // "poster" → true, "wide" → false
  type: formData.type === 'poster',

  // "4.5" → 4.5 (number)
  rating: formData.rating !== '' ? parseFloat(formData.rating) : null,

  // "12" → 12 (number); kosong → null
  episodes: formData.episodes !== '' ? parseInt(formData.episodes, 10) : null,

  // "2023" → kirim apa adanya sebagai string (MockAPI akan menerima)
  releaseYear: formData.releaseYear ?? '',
});

/**
 * Custom Hook: useMovies
 * Memisahkan semua logika pemanggilan API film dari komponen UI.
 * Menyediakan state: movies, loading, error
 * dan fungsi: getMovies, addMovie, updateMovie, deleteMovie
 */
const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ─── GET ALL MOVIES ──────────────────────────────────────────────────────
  const getMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get('/movies');
      // Normalisasi setiap item dari MockAPI ke format UI
      setMovies(response.data.map(normalizeMovie));
    } catch (err) {
      setError(err.message || 'Gagal mengambil data film.');
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── ADD MOVIE (POST) ────────────────────────────────────────────────────
  const addMovie = useCallback(async (newMovieData) => {
    setLoading(true);
    setError(null);
    try {
      // Serialize sebelum kirim ke API
      const payload = serializeMovie(newMovieData);
      const response = await axiosInstance.post('/movies', payload);
      // Normalisasi response sebelum simpan ke state
      setMovies((prev) => [...prev, normalizeMovie(response.data)]);
      return normalizeMovie(response.data);
    } catch (err) {
      setError(err.message || 'Gagal menambahkan film.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── UPDATE MOVIE (PUT) ──────────────────────────────────────────────────
  const updateMovie = useCallback(async (id, updatedData) => {
    setLoading(true);
    setError(null);
    try {
      // Serialize sebelum kirim ke API
      const payload = serializeMovie(updatedData);
      const response = await axiosInstance.put(`/movies/${id}`, payload);
      // Normalisasi response sebelum update state
      const normalized = normalizeMovie(response.data);
      setMovies((prev) =>
        prev.map((movie) => (movie.id === id ? normalized : movie))
      );
      return normalized;
    } catch (err) {
      setError(err.message || 'Gagal mengupdate film.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── DELETE MOVIE (DELETE) ───────────────────────────────────────────────
  const deleteMovie = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await axiosInstance.delete(`/movies/${id}`);
      setMovies((prev) => prev.filter((movie) => movie.id !== id));
    } catch (err) {
      setError(err.message || 'Gagal menghapus film.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    movies,
    setMovies,
    loading,
    error,
    getMovies,
    addMovie,
    updateMovie,
    deleteMovie,
  };
};

export default useMovies;

