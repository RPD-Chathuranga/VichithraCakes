import React from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
  };

  return (
    <section className="newsletter py-5" id="newsletter" data-aos="fade-up">
      <div className="container">
        {/* We keep the form but the CSS will now handle the left alignment */}
        <form onSubmit={handleSubmit} className="newsletter-form shadow-sm">
          <h3 className="fw-bold mb-4">Subscribe for Latest Updates</h3>
          <div className="input-group-custom">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="box" 
              required 
            />
            <button type="submit" className="box2">
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;