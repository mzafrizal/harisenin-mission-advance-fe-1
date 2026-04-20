import { FaCircleInfo, FaVolumeXmark } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';
import { Link } from 'react-router-dom';

const Series = ({ movies }) => {
  const series = movies.filter(m => m.category === 'series');
  const featured = series.length > 0 ? series[0] : null;

  return (
    <>
      <Header />

      <section className="hero" style={{ backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.8) 0%, transparent 100%), url("${featured ? featured.imageSrc : ''}")` }}>
        <div className="hero-content">
          <h1 className="hero-title">{featured ? featured.title : 'Memuat...'}</h1>
          <p className="hero-desc">
            {featured ? featured.description : 'Memuat data...'}
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn-play">Mulai Sekarang</Link>
            <button className="btn-more">
              <FaCircleInfo /> Selengkapnya
            </button>
            <span className="age-rating">18+</span>
            <FaVolumeXmark style={{ marginLeft: '10px', fontSize: '20px', cursor: 'pointer', border: '1px solid white', borderRadius: '50%', padding: '8px' }} />
          </div>
        </div>
      </section>

      <section className="movie-section">
        <h3>Melanjutkan Tonton Series</h3>
        <Carousel>
          {series.map((movie) => (
            <MovieCard key={movie.id} imageSrc={movie.imageSrc} title={movie.title} rating={movie.rating} releaseYear={movie.releaseYear} badgeText={movie.badge} />
          ))}
        </Carousel>
      </section>

      <section className="movie-section">
        <h3>Top Rating Series Hari ini</h3>
        <Carousel>
          {series.map((movie) => (
            <MovieCard key={movie.id} imageSrc={movie.imageSrc} title={movie.title} rating={movie.rating} releaseYear={movie.releaseYear} badgeText={movie.badge} />
          ))}
        </Carousel>
      </section>

      <Footer />
    </>
  );
};

export default Series;
