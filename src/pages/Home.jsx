import { FaCircleInfo, FaVolumeXmark } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';
import { Link } from 'react-router-dom';

const MOCK_DATA = {
  continueWatching: [
    { id: 1, imageSrc: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=300&auto=format&fit=crop', type: 'wide' },
    { id: 2, imageSrc: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=300&auto=format&fit=crop', type: 'wide' },
    { id: 3, imageSrc: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=300&auto=format&fit=crop', type: 'wide' },
    { id: 4, imageSrc: 'https://images.unsplash.com/photo-1574267432553-4b462808152a?q=80&w=300&auto=format&fit=crop', type: 'wide' },
  ],
  topRating: [
    { id: 1, imageSrc: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=200&auto=format&fit=crop', type: 'poster', badge: 'Episode Baru' },
    { id: 2, imageSrc: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 3, imageSrc: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 4, imageSrc: 'https://images.unsplash.com/photo-1518715303843-586e350765b2?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 5, imageSrc: 'https://images.unsplash.com/photo-1596727147705-61a532a659bd?q=80&w=200&auto=format&fit=crop', type: 'poster' },
  ],
  trending: [
    { id: 1, imageSrc: 'https://images.unsplash.com/photo-1535016120720-40c746a6580c?q=80&w=200&auto=format&fit=crop', type: 'poster', badge: 'Top 10' },
    { id: 2, imageSrc: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 3, imageSrc: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 4, imageSrc: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 5, imageSrc: 'https://images.unsplash.com/photo-1510070112810-d4e9a46d9e91?q=80&w=200&auto=format&fit=crop', type: 'poster' },
  ],
  newReleases: [
    { id: 1, imageSrc: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=200&auto=format&fit=crop', type: 'poster', badge: 'Episode Baru' },
    { id: 2, imageSrc: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 3, imageSrc: 'https://images.unsplash.com/photo-1627873649417-c67f701f1949?q=80&w=200&auto=format&fit=crop', type: 'poster' },
    { id: 4, imageSrc: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=200&auto=format&fit=crop', type: 'poster' },
  ]
};

const Home = () => {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Duty After School</h1>
          <p className="hero-desc">
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah. Mereka pun segera menyambung nyawa di garis depan peperangan.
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
        <h3>Melanjutkan Tonton Film</h3>
        <Carousel>
          {MOCK_DATA.continueWatching.map((movie) => (
            <MovieCard key={movie.id} imageSrc={movie.imageSrc} type={movie.type} />
          ))}
        </Carousel>
      </section>

      <section className="movie-section">
        <h3>Top Rating Film dan Series Hari ini</h3>
        <Carousel>
          {MOCK_DATA.topRating.map((movie) => (
            <MovieCard key={movie.id} imageSrc={movie.imageSrc} type={movie.type} badgeText={movie.badge} />
          ))}
        </Carousel>
      </section>

      <section className="movie-section">
        <h3>Film Trending</h3>
        <Carousel>
          {MOCK_DATA.trending.map((movie) => (
            <MovieCard key={movie.id} imageSrc={movie.imageSrc} type={movie.type} badgeText={movie.badge} />
          ))}
        </Carousel>
      </section>

      <section className="movie-section">
        <h3>Rilis Baru</h3>
        <Carousel>
          {MOCK_DATA.newReleases.map((movie) => (
            <MovieCard key={movie.id} imageSrc={movie.imageSrc} type={movie.type} badgeText={movie.badge} />
          ))}
        </Carousel>
      </section>

      <Footer />
    </>
  );
};

export default Home;
