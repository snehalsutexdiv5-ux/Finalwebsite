import React from 'react';

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>Client Testimonials</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"Amazing developer! Delivered the project on time and exceeded our expectations. Highly recommended!"</p>
            <div className="testimonial-author">
              <div className="author-avatar">👩‍💼</div>
              <div>
                <p className="author-name">Sarah Johnson</p>
                <p className="author-role">CEO, TechStartup</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"Fantastic collaboration! Great communication and problem-solving skills. Looking forward to working together again."</p>
            <div className="testimonial-author">
              <div className="author-avatar">👨‍💻</div>
              <div>
                <p className="author-name">Mike Chen</p>
                <p className="author-role">Product Manager, WebCo</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"Professional, reliable, and innovative. Transformed our vision into a beautiful, functional product."</p>
            <div className="testimonial-author">
              <div className="author-avatar">👩‍🎨</div>
              <div>
                <p className="author-name">Emma Davis</p>
                <p className="author-role">Founder, Design Studio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
