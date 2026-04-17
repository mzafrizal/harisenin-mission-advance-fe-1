import PropTypes from 'prop-types';

const Carousel = ({ children }) => {
  return (
    <div className="carousel">
      {children}
    </div>
  );
};

Carousel.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Carousel;
