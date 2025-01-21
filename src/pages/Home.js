import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Home.css';
import ImageCarousel from '../components/ImageCarousel';
import { loadArchitectureImages } from '../loadImages';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const carouselRef = useRef();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 2; // Faster progress
        clearInterval(interval);
        return 100;
      });
    }, 1); // Faster updates

    if (progress === 100) {
      const timeline = gsap.timeline();
      timeline
        .to(".loading-container", {
          opacity: 0,
          duration: 0.8, // Faster fade-out
          delay: 0.2,    // Minimal delay
          onComplete: () => setLoading(false),
        })
        
    }
  }, [progress]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-text">
          <div className="top-text">SABRINA DO</div>
          <div className="bottom-text">PHOTOGRAPHY</div>
        </div>
        <div className="loading-progress">{progress}%</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="background-image">
        <div className="menu-text">Menu</div>
      </div>
      <div className="carousel-container" ref={carouselRef}>
        <ImageCarousel images={loadArchitectureImages()} />
      </div>
    </div>
  );
};

export default Home;
