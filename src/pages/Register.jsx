import { Link } from 'react-router-dom';
import { FaEyeSlash, FaGoogle } from 'react-icons/fa6';
import AuthLayout from '../components/AuthLayout';

const Register = () => {
  return (
    <AuthLayout title="Daftar" subtitle="Selamat datang!">
      <form action="/login">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" placeholder="Masukkan username" required />
        </div>

        <div className="form-group">
          <label htmlFor="password">Kata Sandi</label>
          <div style={{ position: 'relative' }}>
            <input type="password" id="password" placeholder="Masukkan kata sandi" required />
            <FaEyeSlash style={{ position: 'absolute', right: '15px', top: '15px', color: '#888', cursor: 'pointer' }} />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="confirm-password">Konfirmasi Kata Sandi</label>
          <div style={{ position: 'relative' }}>
            <input type="password" id="confirm-password" placeholder="Masukkan kata sandi" required />
            <FaEyeSlash style={{ position: 'absolute', right: '15px', top: '15px', color: '#888', cursor: 'pointer' }} />
          </div>
        </div>

        <div className="auth-links" style={{ justifyContent: 'flex-start' }}>
          <span>
            Sudah punya akun? <Link to="/login" style={{ color: 'white', fontWeight: 'bold' }}>Masuk</Link>
          </span>
        </div>

        <button type="submit" className="btn btn-primary">Daftar</button>

        <div className="divider">Atau</div>

        <button type="button" className="btn btn-google">
          <FaGoogle style={{ color: '#ea4335' }} /> Daftar dengan Google
        </button>
      </form>
    </AuthLayout>
  );
};

export default Register;
