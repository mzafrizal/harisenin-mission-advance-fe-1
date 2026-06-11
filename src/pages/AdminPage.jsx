import { useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';

// ─── Komponen Toast Notifikasi ─────────────────────────────────────────────
const Toast = ({ message, type }) => {
  if (!message) return null;
  const colors = {
    success: { bg: '#1a3a2a', border: '#2ecc71', text: '#2ecc71' },
    error:   { bg: '#3a1a1a', border: '#e74c3c', text: '#e74c3c' },
  };
  const style = colors[type] || colors.success;
  return (
    <div style={{
      position: 'fixed', top: '90px', right: '24px', zIndex: 9999,
      padding: '14px 22px', borderRadius: '10px', fontWeight: 600, fontSize: '14px',
      backgroundColor: style.bg, border: `1px solid ${style.border}`,
      color: style.text, boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
      animation: 'fadeInRight 0.3s ease',
    }}>
      {message}
    </div>
  );
};

const EMPTY_FORM = {
  category: 'film', title: '', imageSrc: '', rating: '',
  episodes: '', releaseYear: '', type: 'poster', badge: '', description: '', genre: ''
};

// ─── AdminPage: menerima fungsi CRUD dari useMovies (via App.jsx) ────────────
const AdminPage = ({ movies, loading, error, addMovie, updateMovie, deleteMovie, getMovies }) => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Tampilkan toast lalu otomatis hilang setelah 3 detik
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 3000);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const fileUrl = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, imageSrc: fileUrl });
    }
  };

  // ─── SUBMIT FORM: POST (tambah) atau PUT (edit) ────────────────────────
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.imageSrc) return;

    setSubmitting(true);
    try {
      if (editingId) {
        // Mode Edit → PUT ke /movies/:id
        await updateMovie(editingId, formData);
        showToast('✅ Film berhasil diperbarui!', 'success');
        setEditingId(null);
      } else {
        // Mode Tambah → POST ke /movies
        await addMovie(formData);
        showToast('✅ Film berhasil ditambahkan!', 'success');
      }
      setFormData(EMPTY_FORM);
    } catch {
      showToast('❌ Terjadi kesalahan. Coba lagi.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (movie) => {
    setFormData({
      category: movie.category || 'film',
      title: movie.title || '',
      imageSrc: movie.imageSrc || '',
      rating: movie.rating || '',
      episodes: movie.episodes || '',
      releaseYear: movie.releaseYear || '',
      type: movie.type || 'poster',
      badge: movie.badge || '',
      description: movie.description || '',
      genre: movie.genre || ''
    });
    setEditingId(movie.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ─── DELETE: DELETE ke /movies/:id ────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus film ini?')) return;
    try {
      await deleteMovie(id);
      showToast('🗑️ Film berhasil dihapus.', 'success');
    } catch {
      showToast('❌ Gagal menghapus film.', 'error');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
  };

  return (
    <>
      <style>{`
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(30px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .loading-spinner {
          display: inline-block; width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.3); border-radius: 50%;
          border-top-color: #fff; animation: spin 0.7s linear infinite;
          margin-right: 8px; vertical-align: middle;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <Header />
      <Toast message={toast.message} type={toast.type} />

      <div style={{ paddingTop: '100px', minHeight: '80vh', padding: '100px 5% 50px 5%' }}>
        <section className="crud-section" style={{ marginTop: '0', borderTop: 'none', backgroundColor: 'transparent' }}>
          <div className="crud-header">
            <h3>Kelola Daftar Tontonan & Assets</h3>
            <p>Tambahkan, ubah, atau hapus film dan series. Data tersimpan di MockAPI.</p>
          </div>

          {/* Tampilkan error API jika ada */}
          {error && (
            <div style={{ background: '#3a1a1a', border: '1px solid #e74c3c', borderRadius: '8px',
              padding: '12px 18px', color: '#e74c3c', marginBottom: '20px', fontSize: '14px' }}>
              ⚠️ Error API: {error}
              <button onClick={getMovies} style={{ marginLeft: '12px', background: 'transparent',
                border: '1px solid #e74c3c', color: '#e74c3c', borderRadius: '5px',
                padding: '2px 10px', cursor: 'pointer', fontSize: '12px' }}>
                Coba Lagi
              </button>
            </div>
          )}

          <div className="crud-container">
            <form className="crud-form" onSubmit={handleAddSubmit}>
              <h4>{editingId ? '✏️ Edit Item' : '➕ Tambah Baru'}</h4>
              <div className="form-group-inline" style={{ alignItems: 'flex-start' }}>
                <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <select name="category" value={formData.category} onChange={handleInputChange} className="crud-input">
                    <option value="film">Film</option>
                    <option value="series">Series</option>
                  </select>
                  <input type="text" name="title" placeholder="Judul" value={formData.title} onChange={handleInputChange} required className="crud-input" />
                  <input type="text" name="genre" placeholder="Genre (contoh: Action, Drama)" value={formData.genre} onChange={handleInputChange} className="crud-input" />
                  <label style={{ fontSize: '12px', color: '#aaa', marginTop: '5px', marginBottom: '-10px' }}>
                    Poster Gambar (URL atau Upload)
                  </label>
                  <input type="text" name="imageSrc" placeholder="URL gambar (https://...)" value={formData.imageSrc} onChange={handleInputChange} className="crud-input" />
                  <input type="file" accept="image/*" onChange={handleFileChange} className="crud-input" style={{ padding: '8px' }} />
                  <textarea name="description" placeholder="Deskripsi Film / Series" value={formData.description} onChange={handleInputChange} className="crud-input" rows="4" />
                </div>
                <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <select name="rating" value={formData.rating} onChange={handleInputChange} className="crud-input">
                    <option value="">Pilih Rating</option>
                    <option value="5.0">5.0 ⭐</option>
                    <option value="4.5">4.5 ⭐</option>
                    <option value="4.0">4.0 ⭐</option>
                    <option value="3.5">3.5 ⭐</option>
                    <option value="3.0">3.0 ⭐</option>
                    <option value="2.5">2.5 ⭐</option>
                    <option value="2.0">2.0 ⭐</option>
                    <option value="1.0">1.0 ⭐</option>
                  </select>
                  <input type="number" name="releaseYear" placeholder="Tahun Rilis" value={formData.releaseYear} onChange={handleInputChange} className="crud-input" />
                  {formData.category === 'series' && (
                    <input type="number" name="episodes" placeholder="Jumlah Episode" value={formData.episodes} onChange={handleInputChange} className="crud-input" />
                  )}
                  <select name="type" value={formData.type} onChange={handleInputChange} className="crud-input">
                    <option value="wide">Wide (Landscape)</option>
                    <option value="poster">Poster (Portrait)</option>
                  </select>
                  <input type="text" name="badge" placeholder="Badge Text (Opsional)" value={formData.badge} onChange={handleInputChange} className="crud-input" />
                </div>
              </div>
              <div className="crud-form-actions">
                <button type="submit" className="btn-crud-submit" disabled={submitting}>
                  {submitting && <span className="loading-spinner" />}
                  {submitting ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah Item'}
                </button>
                {editingId && (
                  <button type="button" className="btn-crud-cancel" onClick={handleCancelEdit}>
                    Batal
                  </button>
                )}
              </div>
            </form>

            <div className="crud-list">
              <table className="crud-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Gambar</th>
                    <th>Info</th>
                    <th>Rating/Tahun</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Loading state saat GET data */}
                  {loading && (
                    <tr>
                      <td colSpan="5" className="text-center" style={{ padding: '30px', color: '#aaa' }}>
                        <span className="loading-spinner" style={{ borderTopColor: '#aaa' }} />
                        Memuat data dari API...
                      </td>
                    </tr>
                  )}

                  {!loading && movies.map(movie => (
                    <tr key={movie.id}>
                      <td>{movie.id}</td>
                      <td>
                        {movie.imageSrc
                          ? <img src={movie.imageSrc} alt="Preview" className="crud-preview-img" style={{ height: 'auto', maxHeight: '150px' }} />
                          : <span style={{ color: '#555', fontSize: '12px' }}>Tidak ada gambar</span>
                        }
                      </td>
                      <td>
                        <strong>{movie.title}</strong><br />
                        <span style={{ fontSize: '12px', color: '#888' }}>
                          {movie.category?.toUpperCase()} | {movie.genre || '-'} | {movie.type?.toUpperCase()} | {movie.badge || '-'}
                        </span>
                      </td>
                      <td>
                        Rating: {movie.rating || '-'}<br />
                        Tahun: {movie.releaseYear || '-'}<br />
                        {movie.category === 'series' && `Episode: ${movie.episodes || '-'}`}
                      </td>
                      <td>
                        <div className="crud-actions">
                          <button className="btn-edit" onClick={() => handleEdit(movie)} title="Edit"><FaPen /></button>
                          <button className="btn-delete" onClick={() => handleDelete(movie.id)} title="Hapus"><FaTrash /></button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {!loading && movies.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center" style={{ padding: '30px', color: '#666' }}>
                        Daftar tontonan kosong. Tambahkan film pertama kamu!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default AdminPage;
