import React from 'react';
import Logo from '../assets/cakes/logo.jpeg'; 
import './Nav.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light py-0.5" data-aos="fade-up"> {/* Changed navbar-dark to navbar-light for dark text */}
      <div className="container">
        <a className="navbar-brand" href="#" onClick={() => window.location.reload()}> 
          <img src={Logo} alt="Logo" height="80" className="rounded" />
        </a>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-3">
            <li className="nav-item"><a className="nav-link text-uppercase small fw-bold" href="#home" onClick={() => window.location.reload()}>Home</a></li>
            <li className="nav-item"><a className="nav-link text-uppercase small fw-bold" href="#blogs">Blogs</a></li>
            <li className="nav-item"><a className="nav-link text-uppercase small fw-bold" href="#category">Category</a></li>
            <li className="nav-item"><a className="nav-link text-uppercase small fw-bold" href="#contact">Contact</a></li>
            <li className="nav-item ms-lg-3">
              {/* Removed inline style to let CSS handle the color */}
              <a href="https://wa.me/94781274795" target='_blank'>
                <button className="btn btn-brand-pink rounded-pill px-4 fw-bold">
                  ORDER NOW
                </button>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;