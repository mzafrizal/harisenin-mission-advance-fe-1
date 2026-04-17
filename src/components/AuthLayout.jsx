import PropTypes from 'prop-types';
import { FaClapperboard } from 'react-icons/fa6';

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="auth-body">
      <div className="auth-card">
        <div className="logo">
          <FaClapperboard /> CHILL
        </div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
        
        {children}
      </div>
    </div>
  );
};

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default AuthLayout;
