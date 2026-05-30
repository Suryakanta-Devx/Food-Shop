import React from 'react';
import { Leaf, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-bg-shapes">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Leaf size={16} />
            <span>Radha Krishna To All Customers</span>
          </div>
          
          <h1 className="hero-title">
            Welcome to Our <br/>
            <span>Farmer Fresh</span> Market
          </h1>
          
          <p className="hero-text">
            Experience nature's finest. We bring organic, locally sourced groceries, fruits, and vegetables straight from the farm to your table.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-secondary">
              Shop Now <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline-white">
              Our Story
            </button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-glass">
            <div className="hero-image-inner">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80" 
                alt="Fresh Market Produce" 
                className="hero-image"
              />
              <div className="hero-image-overlay"></div>
              <div className="hero-image-text">
                <h3>100% Organic</h3>
                <p>Certified by local farmers</p>
              </div>
            </div>
          </div>
          
          <div className="hero-floating-badge">
            <div className="hero-floating-icon">
              <Leaf size={24} />
            </div>
            <div className="hero-floating-text">
              <h4>Fresh Daily</h4>
              <p>Harvested today</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
