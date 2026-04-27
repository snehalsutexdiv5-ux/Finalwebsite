import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I'm <span className="highlight">Snehal Thummar</span></h1>
          <h2>Full Stack Developer</h2>
          <p className="tagline">Building innovative web solutions with passion and precision.</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View My Work</a>
            <a href="#contact" className="btn secondary">Get In Touch</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face" alt="Professional Photo" className="profile-photo" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
