import React from 'react';
import './AboutMe.css';

function AboutMe() {
  return (
    <div className="about-container">
      <img src={require('../images/aboutme.jpg')} alt="About Me" className="about-image" />
      <div className="about-text">
        <h1>About Me</h1>
        <p>
          Welcome to my photography portfolio! I am passionate about capturing moments and telling stories through my lens. 
          My journey in photography began at a young age, and it has since evolved into a lifelong passion. 
          I love exploring new places and finding beauty in the everyday.
        </p>
        <p>
          Here, you will find a collection of my work, including nature and architectural photography. 
          I hope my images inspire you and convey the emotions I felt while capturing them.
        </p>
      </div>
    </div>
  );
}

export default AboutMe; 