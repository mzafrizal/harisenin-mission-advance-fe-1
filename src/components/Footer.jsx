import { FaClapperboard } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer>
      <div className="footer-logo">
        <div className="logo" style={{ justifyContent: 'flex-start', marginBottom: '0' }}>
          <FaClapperboard /> CHILL
        </div>
        <p>&copy; 2026 Chill All Rights Reserved.</p>
      </div>

      <div className="footer-col">
        <h4>Genre</h4>
        <ul>
          <li><a href="#">Aksi</a></li>
          <li><a href="#">Anak-anak</a></li>
          <li><a href="#">Anime</a></li>
          <li><a href="#">Britania</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>&nbsp;</h4>
        <ul>
          <li><a href="#">Drama</a></li>
          <li><a href="#">Fantasi Ilmiah &amp; Fantasi</a></li>
          <li><a href="#">Kejahatan</a></li>
          <li><a href="#">KDrama</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>&nbsp;</h4>
        <ul>
          <li><a href="#">Komedi</a></li>
          <li><a href="#">Petualangan</a></li>
          <li><a href="#">Perang</a></li>
          <li><a href="#">Romantis</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Bantuan</h4>
        <ul>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Kontak Kami</a></li>
          <li><a href="#">Privasi</a></li>
          <li><a href="#">Syarat &amp; Ketentuan</a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
