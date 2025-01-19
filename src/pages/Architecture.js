import React, { useState } from 'react';
import { loadArchitectureImages } from '../loadImages';
import ImageCarousel from '../components/ImageCarousel';
import './Architecture.css';

const Architecture = () => {
  const architectureImages = loadArchitectureImages();
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openCarousel = (index) => {
    setSelectedIndex(index);
    setIsCarouselOpen(true);
  };

  const closeCarousel = () => {
    setIsCarouselOpen(false);
  };

  return (
    <div className="architecture-container">
      <h1>Architecture</h1>
      <div className="photo-grid">
        {architectureImages.map((image, index) => (
          <div
            key={index}
            className="grid-item"
            onClick={() => openCarousel(index)}
          >
            <img src={image} alt={`Architecture ${index + 1}`} />
          </div>
        ))}
      </div>
      {isCarouselOpen && (
        <div className="carousel-modal">
          <button className="close-button" onClick={closeCarousel}>
            ✖
          </button>
          <ImageCarousel images={architectureImages} startingIndex={selectedIndex} />
        </div>
      )}
    </div>
  );
};

export default Architecture;
