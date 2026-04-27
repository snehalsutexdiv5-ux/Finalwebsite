import React, { useEffect, useRef } from 'react';

const About = () => {
  const statsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          const h3 = entry.target.querySelector('h3');
          const text = h3.textContent;
          const number = parseInt(text);
          if (!isNaN(number)) {
            let current = 0;
            const target = number;
            const duration = 2000;
            const increment = target / (duration / 16);
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                h3.textContent = target + (text.includes('+') ? '+' : '');
                clearInterval(timer);
              } else {
                h3.textContent = Math.floor(current) + (text.includes('+') ? '+' : '');
              }
            }, 16);
            entry.target.dataset.counted = 'true';
          }
        }
      });
    }, { threshold: 0.5 });

    statsRef.current.forEach(stat => {
      if (stat) observer.observe(stat);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>I'm a passionate full-stack developer with over 5 years of experience creating web applications that solve real-world problems. I love turning complex requirements into simple, beautiful, and intuitive solutions.</p>
            <p>When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community through blog posts and mentoring.</p>
            <p>My goal is to build products that not only meet business objectives but also provide exceptional user experiences.</p>
          </div>
          <div className="about-stats">
            <div className="stat" ref={el => statsRef.current[0] = el}>
              <h3>50+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat" ref={el => statsRef.current[1] = el}>
              <h3>5+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat" ref={el => statsRef.current[2] = el}>
              <h3>100+</h3>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
