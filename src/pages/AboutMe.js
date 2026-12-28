import React from 'react';
import './AboutMe.css';

function AboutMe() {
  return (
    <div className="about-container">
      <img src={require('../images/aboutme.jpg')} alt="About Me" className="about-image" />
      <div className="about-text">
        <h1>About Me</h1>
        <p>Nature and architectural photography.</p>
      </div>
    </div>
  );
}

export default AboutMe; 