import React, { useState, useEffect } from 'react';
import './ImageCarousel.css';

const ImageCarousel = ({ images, startingIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(startingIndex);

  useEffect(() => {
    setCurrentIndex(startingIndex);
  }, [startingIndex]);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel-container">
      <button className="carousel-button left" onClick={prevImage}>
        ❮
      </button>
      <div className="carousel-image">
        <img src={images[currentIndex]} alt={`Carousel slide ${currentIndex + 1}`} />
      </div>
      <button className="carousel-button right" onClick={nextImage}>
        ❯
      </button>
    </div>
  );
};

export default ImageCarousel;
