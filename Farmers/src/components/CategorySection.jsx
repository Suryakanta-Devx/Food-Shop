import React from 'react';
import ProductCard from './ProductCard';

const CategorySection = ({ category, addToCart }) => {
  return (
    <section className="category-section" id={category.id}>
      <div className="container">
        
        <div className="category-banner">
          <img 
            src={category.bannerImage} 
            alt={category.title} 
            className="category-banner-img"
          />
          <div className="category-banner-overlay">
            <div className="category-banner-content">
              <h2 className="category-banner-title">{category.title}</h2>
              <p className="category-banner-desc">
                {category.description}
              </p>
            </div>
          </div>
        </div>

        <div className="product-grid">
          {category.products.map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
