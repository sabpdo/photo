import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import './Home.css';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 2; 
        clearInterval(interval);
        return 100;
      });
    }, 1);

    if (progress === 100) {
      const timeline = gsap.timeline();
      timeline
        .to(".loading-container", {
          opacity: 0,
          duration: 0.8,
          delay: 0.2,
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
    </div>
  );
};

export default Home;
