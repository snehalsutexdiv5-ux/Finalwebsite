import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image">
              <span className="project-icon">🛍️</span>
            </div>
            <div className="project-content">
              <h3>E-commerce Platform</h3>
              <p className="project-description">
                <strong>Problem:</strong> Small businesses struggled with outdated online presence.<br />
                <strong>Solution:</strong> Built a modern, responsive e-commerce platform with inventory management.
              </p>
              <div className="tech-stack">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
                <span>Stripe</span>
              </div>
              <div className="project-links">
                <a href="#" className="btn small">Live Demo</a>
                <a href="#" className="btn small secondary">Case Study</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <span className="project-icon">✓</span>
            </div>
            <div className="project-content">
              <h3>Task Management App</h3>
              <p className="project-description">
                <strong>Problem:</strong> Teams needed better collaboration tools.<br />
                <strong>Solution:</strong> Developed a real-time task management application with team features.
              </p>
              <div className="tech-stack">
                <span>Vue.js</span>
                <span>Express</span>
                <span>PostgreSQL</span>
                <span>Socket.io</span>
              </div>
              <div className="project-links">
                <a href="#" className="btn small">Live Demo</a>
                <a href="#" className="btn small secondary">Case Study</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <span className="project-icon">✓</span>
            </div>
            <div className="project-content">
              <h3>Weather Dashboard</h3>
              <p className="project-description">
                <strong>Problem:</strong> Users wanted accurate, localized weather information.<br />
                <strong>Solution:</strong> Created an interactive weather dashboard with forecasts and maps.
              </p>
              <div className="tech-stack">
                <span>JavaScript</span>
                <span>HTML5</span>
                <span>CSS3</span>
                <span>OpenWeather API</span>
              </div>
              <div className="project-links">
                <a href="#" className="btn small">Live Demo</a>
                <a href="#" className="btn small secondary">Case Study</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
