import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';
import ImageCarousel from '../components/ImageCarousel';
import { loadArchitectureImages } from '../loadImages';

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { name: 'About Me', link: '/about', color: '#ff7eb3' },
  { name: 'Architecture', link: '/architecture', color: '#61dafb' },
  { name: 'About', link: '/about', color: '#22c55e' },
];

const Home = () => {
  const linesRef = useRef([]);
  const carouselRef = useRef();
  const scrollCarouselRef = useRef();

  useEffect(() => {
    // Existing animation for hero section and carousel
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom center',
        scrub: true,
      },
    });

    timeline
      .to(linesRef.current[0], { x: '-100vw', duration: 1 })
      .to(linesRef.current[1], { x: '100vw', duration: 1 }, '<')
      .to(linesRef.current[2], { x: '-100vw', duration: 1 }, '<')
      .to(linesRef.current[3], { x: '100vw', duration: 1 }, '<')
      .to(carouselRef.current, { opacity: 1, y: 0, duration: 1 }, '<')
      .to(scrollCarouselRef.current, { opacity: 1, y: 0, duration: 1 }, '<');

   
    }, []);

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 ref={(el) => (linesRef.current[0] = el)}>Sabrina</h1>
        <h1 ref={(el) => (linesRef.current[1] = el)}>Do</h1>
        <h1 ref={(el) => (linesRef.current[2] = el)}>Photography</h1>
        <h1 ref={(el) => (linesRef.current[3] = el)}>Portfolio</h1>
      </div>

      <div className="carousel-container" ref={carouselRef}>
        <ImageCarousel images={loadArchitectureImages()} />
      </div>

      
    </div>
  );
};

export default Home;
