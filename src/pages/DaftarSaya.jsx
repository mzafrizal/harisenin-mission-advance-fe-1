import Header from '../components/Header';
import Footer from '../components/Footer';
import MovieCard from '../components/MovieCard';

const DaftarSaya = ({ movies }) => {
  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px', minHeight: '80vh', padding: '100px 5% 50px 5%' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '25px', marginTop: '20px' }}>Daftar Saya</h2>
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              imageSrc={movie.imageSrc} 
              title={movie.title} 
              rating={movie.rating} 
              releaseYear={movie.releaseYear} 
              badgeText={movie.badge} 
            />
          ))}
          {movies.length === 0 && <p style={{ color: '#aaa' }}>Belum ada daftar tontonan yang ditambahkan.</p>}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DaftarSaya;
