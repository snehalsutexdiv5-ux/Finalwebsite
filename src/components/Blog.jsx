import React from 'react';

const Blog = () => {
  return (
    <section id="blog" className="blog">
      <div className="container">
        <h2>Latest Blog Posts</h2>
        <div className="blog-grid">
          <article className="blog-post">
            <div className="blog-image">
              <span className="blog-icon">📝</span>
            </div>
            <div className="blog-content">
              <h3>10 Tips for Writing Clean Code</h3>
              <p>Learn the best practices for writing maintainable and readable code that your future self will thank you for.</p>
              <a href="#" className="read-more">Read More →</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="blog-image">
              <span className="blog-icon">🏗️</span>
            </div>
            <div className="blog-content">
              <h3>Building Scalable Web Applications</h3>
              <p>Discover the architectural patterns and technologies that help build applications that grow with your business.</p>
              <a href="#" className="read-more">Read More →</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="blog-image">
              <span className="blog-icon">🚀</span>
            </div>
            <div className="blog-content">
              <h3>The Future of Web Development</h3>
              <p>Exploring emerging trends and technologies that are shaping the future of web development.</p>
              <a href="#" className="read-more">Read More →</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Blog;
