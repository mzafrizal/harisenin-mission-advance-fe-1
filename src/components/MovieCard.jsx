import PropTypes from 'prop-types';
import { FaStar } from 'react-icons/fa6';

const MovieCard = ({ imageSrc, title, rating, releaseYear, altText, badgeText }) => {
  return (
    <div className="card card-poster">
      <div className="card-image-wrapper">
        {badgeText && <span className="badge">{badgeText}</span>}
        <img src={imageSrc} alt={altText || title || 'Movie'} />
      </div>
      <div className="card-info">
        <h4 className="card-title">{title}</h4>
        <div className="card-meta">
          <span className="card-rating"><FaStar style={{color: '#f5c518', marginRight: '4px', marginBottom: '2px'}}/>{rating || '-'}</span>
          <span className="card-year">{releaseYear || '-'}</span>
        </div>
      </div>
    </div>
  );
};

MovieCard.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  title: PropTypes.string,
  rating: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  releaseYear: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  altText: PropTypes.string,
  badgeText: PropTypes.string,
};

export default MovieCard;
