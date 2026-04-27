import React, { useState } from 'react';

const Contact = () => {
  const [buttonText, setButtonText] = useState('Send Message');
  const [disabled, setDisabled] = useState(false);

  const handleSubmit = (e) => {
    // The original form submits to Web3Forms automatically via action attribute.
    // If you prevent default, you'd need to handle fetch manually.
    // To match original behavior which just shows "Sending...", we can let it submit.
    // But since it navigates away by default, a better react way is to fetch.
    e.preventDefault();
    setButtonText('Sending...');
    setDisabled(true);

    const formData = new FormData(e.target);

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    }).then(() => {
      setButtonText('Message Sent!');
      setTimeout(() => {
        setButtonText('Send Message');
        setDisabled(false);
        e.target.reset();
      }, 3000);
    }).catch(() => {
      setButtonText('Error. Try Again.');
      setTimeout(() => {
        setButtonText('Send Message');
        setDisabled(false);
      }, 3000);
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <p>I'm always interested in new opportunities and collaborations. Let's discuss how we can work together!</p>
            <div className="social-links">
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="social-link">LinkedIn</a>
              <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="social-link">GitHub</a>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="contact-form">
            <input type="hidden" name="access_key" value="YOUR_WEB3FORM_ACCESS_KEY" />
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn primary" disabled={disabled}>{buttonText}</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
