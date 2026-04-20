import { useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AdminPage = ({ movies, setMovies }) => {
  const [formData, setFormData] = useState({ 
    category: 'film', 
    title: '', 
    imageSrc: '', 
    rating: '', 
    episodes: '', 
    releaseYear: '',
    type: 'poster',
    badge: '',
    description: '',
    genre: ''
  });
  const [editingId, setEditingId] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const fileUrl = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, imageSrc: fileUrl });
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.imageSrc) return;

    if (editingId) {
      setMovies(movies.map(m => m.id === editingId ? { ...m, ...formData } : m));
      setEditingId(null);
    } else {
      const newId = movies.length > 0 ? Math.max(...movies.map(m => m.id)) + 1 : 1;
      setMovies([...movies, { id: newId, ...formData }]);
    }
    setFormData({ category: 'film', title: '', imageSrc: '', rating: '', episodes: '', releaseYear: '', type: 'poster', badge: '', description: '', genre: '' });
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
  };

  const handleDelete = (id) => {
    setMovies(movies.filter(m => m.id !== id));
  };

  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px', minHeight: '80vh', padding: '100px 5% 50px 5%' }}>
      <section className="crud-section" style={{ marginTop: '0', borderTop: 'none', backgroundColor: 'transparent' }}>
        <div className="crud-header">
          <h3>Kelola Daftar Tontonan & Assets</h3>
          <p>Tambahkan, ubah, atau hapus film dan series. Pilih kategori untuk menyesuaikan input.</p>
        </div>
        
        <div className="crud-container">
          <form className="crud-form" onSubmit={handleAddSubmit}>
            <h4>{editingId ? 'Edit Item' : 'Tambah Baru'}</h4>
            <div className="form-group-inline" style={{ alignItems: 'flex-start' }}>
              <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <select name="category" value={formData.category} onChange={handleInputChange} className="crud-input">
                  <option value="film">Film</option>
                  <option value="series">Series</option>
                </select>
                <input type="text" name="title" placeholder="Judul" value={formData.title} onChange={handleInputChange} required className="crud-input" />
                <input type="text" name="genre" placeholder="Genre (contoh: Action, Drama)" value={formData.genre} onChange={handleInputChange} className="crud-input" />
                <label style={{ fontSize: '12px', color: '#aaa', marginTop: '5px', marginBottom: '-10px' }}>Poster Gambar (Upload file lokal)</label>
                <input type="file" accept="image/*" onChange={handleFileChange} className="crud-input" style={{ padding: '8px' }} />
                <textarea name="description" placeholder="Deskripsi Film / Series" value={formData.description} onChange={handleInputChange} className="crud-input" rows="4"></textarea>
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
              <button type="submit" className="btn-crud-submit">
                {editingId ? 'Simpan Perubahan' : 'Tambah Item'}
              </button>
              {editingId && (
                <button type="button" className="btn-crud-cancel" onClick={() => { setEditingId(null); setFormData({ category: 'film', title: '', imageSrc: '', rating: '', episodes: '', releaseYear: '', type: 'poster', badge: '', description: '', genre: '' }); }}>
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
                {movies.map(movie => (
                  <tr key={movie.id}>
                    <td>{movie.id}</td>
                    <td>
                      <img src={movie.imageSrc} alt="Preview" className="crud-preview-img" style={{ height: 'auto', maxHeight:'150px' }} />
                    </td>
                    <td>
                      <strong>{movie.title}</strong><br/>
                      <span style={{ fontSize: '12px', color: '#888' }}>
                        {movie.category.toUpperCase()} | {movie.genre || '-'} | {movie.type.toUpperCase()} | {movie.badge || '-'}
                      </span>
                    </td>
                    <td>
                      Rating: {movie.rating || '-'}<br/>
                      Tahun: {movie.releaseYear || '-'}<br/>
                      {movie.category === 'series' && `Episode: ${movie.episodes || '-'}`}
                    </td>
                    <td>
                      <div className="crud-actions">
                        <button className="btn-edit" onClick={() => handleEdit(movie)}><FaPen /></button>
                        <button className="btn-delete" onClick={() => handleDelete(movie.id)}><FaTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {movies.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center">Daftar tontonan kosong.</td>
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
