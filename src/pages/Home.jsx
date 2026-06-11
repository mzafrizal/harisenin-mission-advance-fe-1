import { FaCircleInfo, FaVolumeXmark } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';
import { Link } from 'react-router-dom';

// ─── Komponen Loading Skeleton untuk Carousel ───────────────────────────────
const CarouselSkeleton = () => (
  <div style={{ display: 'flex', gap: '12px', overflow: 'hidden', padding: '8px 0' }}>
    {[...Array(5)].map((_, i) => (
      <div key={i} style={{
        minWidth: '160px', height: '240px', borderRadius: '10px',
        background: 'linear-gradient(90deg, #1a1a2e 25%, #16213e 50%, #1a1a2e 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        flexShrink: 0,
      }} />
    ))}
  </div>
);

const Home = ({ movies, loading, error }) => {
  const films = movies.filter(m => m.category === 'film');
  const series = movies.filter(m => m.category === 'series');
  const featured = movies.length > 0 ? movies[0] : null;

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      <Header />

      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: featured
          ? `linear-gradient(to right, rgba(0,0,0,0.85) 0%, transparent 100%), url("${featured.imageSrc}")`
          : 'linear-gradient(to right, #0f0f1a, #1a1a2e)',
      }}>
        <div className="hero-content">
          {loading ? (
            <>
              <div style={{ width: '300px', height: '42px', borderRadius: '8px', background: '#1a1a2e', animation: 'shimmer 1.5s infinite', marginBottom: '16px' }} />
              <div style={{ width: '450px', height: '18px', borderRadius: '6px', background: '#1a1a2e', animation: 'shimmer 1.5s infinite', marginBottom: '8px' }} />
              <div style={{ width: '380px', height: '18px', borderRadius: '6px', background: '#1a1a2e', animation: 'shimmer 1.5s infinite' }} />
            </>
          ) : (
            <>
              <h1 className="hero-title">{featured ? featured.title : 'Selamat Datang'}</h1>
              <p className="hero-desc">{featured ? featured.description : 'Belum ada konten tersedia.'}</p>
              <div className="hero-buttons">
                <Link to="/login" className="btn-play">Mulai Sekarang</Link>
                <button className="btn-more"><FaCircleInfo /> Selengkapnya</button>
                <span className="age-rating">18+</span>
                <FaVolumeXmark style={{ marginLeft: '10px', fontSize: '20px', cursor: 'pointer', border: '1px solid white', borderRadius: '50%', padding: '8px' }} />
              </div>
            </>
          )}
        </div>
      </section>

      {/* Banner Error API */}
      {error && (
        <div style={{
          margin: '20px 5%', padding: '14px 20px', borderRadius: '10px',
          background: '#3a1a1a', border: '1px solid #e74c3c',
          color: '#e74c3c', fontSize: '14px', fontWeight: 500,
        }}>
          ⚠️ Gagal memuat data dari API: {error}
        </div>
      )}

      <section className="movie-section">
        <h3>Melanjutkan Tontonan</h3>
        {loading ? <CarouselSkeleton /> : (
          <Carousel>
            {movies.map((movie) => (
              <MovieCard key={movie.id} imageSrc={movie.imageSrc} title={movie.title} rating={movie.rating} releaseYear={movie.releaseYear} badgeText={movie.badge} />
            ))}
          </Carousel>
        )}
      </section>

      <section className="movie-section">
        <h3>Top Rating Film Hari ini</h3>
        {loading ? <CarouselSkeleton /> : (
          <Carousel>
            {films.map((movie) => (
              <MovieCard key={movie.id} imageSrc={movie.imageSrc} title={movie.title} rating={movie.rating} releaseYear={movie.releaseYear} badgeText={movie.badge} />
            ))}
          </Carousel>
        )}
      </section>

      <section className="movie-section">
        <h3>Series Trending</h3>
        {loading ? <CarouselSkeleton /> : (
          <Carousel>
            {series.map((movie) => (
              <MovieCard key={movie.id} imageSrc={movie.imageSrc} title={movie.title} rating={movie.rating} releaseYear={movie.releaseYear} badgeText={movie.badge} />
            ))}
          </Carousel>
        )}
      </section>

      <Footer />
    </>
  );
};

export default Home;
