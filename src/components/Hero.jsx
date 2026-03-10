import React from 'react';
import './Hero.css';
import IMAGES from './images';

function Hero() {
  return (
    <section className="hero-container" data-aos="fade-up">
      <div className="hero-content">
        
        {/* Text Side */}
        <div className="hero-text-side">
          <h1 className="hero-title">Vichithra Cake Production</h1>
          <p className="hero-subtitle">
            Delicious cakes, freshly baked with love. From birthdays to weddings, 
            we make your celebrations sweeter.
          </p>
          <div className="hero-btn-group ">
            <a href="https://wa.me/94781274795" target='_blank' className="btn-whatsapp">
              Order via WhatsApp
            </a>
            <a href="#category" arget='_blank'>
              <button className="btn-outline">Browse Category</button>
            </a>
          </div>
        </div>

        {/* Image Side */}
        <div className="hero-image-side">
          <div className="image-wrapper">
            <img src={IMAGES.Back} alt="Cake Hero" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;