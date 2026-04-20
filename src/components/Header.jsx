import { Link } from 'react-router-dom';
import { FaClapperboard } from 'react-icons/fa6';
import '../index.css';

const Header = () => {
  return (
    <header>
      <div className="nav-left">
        <Link to="/beranda" className="logo">
          <FaClapperboard /> CHILL
        </Link>
        <nav className="nav-links">
          <Link to="/series">Series</Link>
          <Link to="/film">Film</Link>
          <Link to="/daftar-saya">Daftar Saya</Link>
          <Link to="/admin">Kelola</Link>
        </nav>
      </div>

      <div className="nav-right">
        <div className="avatar" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop')", backgroundSize: "cover" }}></div>
      </div>
    </header>
  );
};

export default Header;
