import { Link } from 'react-router-dom';
import { FaClapperboard } from 'react-icons/fa6';
import '../index.css';

const Header = () => {
  return (
    <header>
      <div className="nav-left">
        <Link to="/dashboard" className="logo">
          <FaClapperboard /> CHILL
        </Link>
        <nav className="nav-links">
          <a href="#">Series</a>
          <a href="#">Film</a>
          <a href="#">Daftar Saya</a>
        </nav>
      </div>

      <div className="nav-right">
        <div className="avatar" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop')", backgroundSize: "cover" }}></div>
      </div>
    </header>
  );
};

export default Header;
