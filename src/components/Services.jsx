import React from 'react';

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2>What I Offer</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">💻</div>
            <h3>Web Development</h3>
            <p>Full-stack web development with modern technologies and best practices.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Mobile-first approach ensuring perfect display on all devices.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚡</div>
            <h3>Performance</h3>
            <p>Optimized code for lightning-fast load times and smooth user experience.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔒</div>
            <h3>Security</h3>
            <p>Best security practices to protect your data and users.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🚀</div>
            <h3>Deployment</h3>
            <p>Seamless deployment and maintenance on cloud platforms.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🤝</div>
            <h3>Support</h3>
            <p>Ongoing support and maintenance for your projects.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
