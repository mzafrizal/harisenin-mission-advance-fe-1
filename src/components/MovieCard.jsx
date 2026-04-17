import PropTypes from 'prop-types';

const MovieCard = ({ imageSrc, altText, type, badgeText }) => {
  // type can be 'wide' or 'poster'
  const cardClass = `card card-${type || 'poster'}`;

  return (
    <div className={cardClass}>
      {badgeText && <span className="badge">{badgeText}</span>}
      <img src={imageSrc} alt={altText || 'Movie'} />
    </div>
  );
};

MovieCard.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  altText: PropTypes.string,
  type: PropTypes.oneOf(['wide', 'poster']),
  badgeText: PropTypes.string,
};

export default MovieCard;
