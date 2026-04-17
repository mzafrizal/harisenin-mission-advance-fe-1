import { Link } from 'react-router-dom';
import { FaEyeSlash, FaGoogle } from 'react-icons/fa6';
import AuthLayout from '../components/AuthLayout';

const Login = () => {
  return (
    <AuthLayout title="Masuk" subtitle="Selamat datang kembali!">
      <form action="/dashboard">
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

        <div className="auth-links">
          <span>
            Belum punya akun? <Link to="/register" style={{ color: 'white', fontWeight: 'bold' }}>Daftar</Link>
          </span>
          <a href="#">Lupa kata sandi?</a>
        </div>

        <button type="submit" className="btn btn-primary">Masuk</button>

        <div className="divider">Atau</div>

        <button type="button" className="btn btn-google">
          <FaGoogle style={{ color: '#ea4335' }} /> Masuk dengan Google
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
