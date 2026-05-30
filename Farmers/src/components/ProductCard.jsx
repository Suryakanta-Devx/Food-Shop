import React, { useState } from 'react';
import { ShoppingCart, Star, Minus, Plus } from 'lucide-react';

const ProductCard = ({ product, addToCart }) => {
  // Start with 1.0 kg as default
  const [quantity, setQuantity] = useState(1.0);

  const increment = () => {
    if (quantity < 200) setQuantity(prev => parseFloat((prev + 0.1).toFixed(1)));
  };

  const decrement = () => {
    if (quantity > 0.2) setQuantity(prev => parseFloat((prev - 0.1).toFixed(1)));
  };

  const handleManualInput = (e) => {
    let val = parseFloat(e.target.value);
    if (!isNaN(val)) {
      if (val > 200) val = 200;
      setQuantity(val);
    }
  };

  const handleBlur = () => {
    if (quantity < 0.2 || isNaN(quantity)) {
      setQuantity(0.2);
    }
  };

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  const subtotal = (product.price * quantity).toFixed(2);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <div className="product-image-wrapper">
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-image"
          />
          <div className="product-image-overlay"></div>
        </div>
        <div className="product-rating">
          <Star size={14} />
          <span>{product.rating}</span>
        </div>
      </div>
      
      <div className="product-details">
        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-subtitle">Fresh & Organic</p>
        </div>
        
        {/* Quantity Controls */}
        <div className="quantity-controls">
          <div className="quantity-stepper">
            <button onClick={decrement} className="stepper-btn"><Minus size={16}/></button>
            <div className="quantity-input-wrapper">
              <input 
                type="number" 
                min="0.2" max="200" step="0.1"
                value={quantity}
                onChange={handleManualInput}
                onBlur={handleBlur}
                className="quantity-input"
              />
              <span className="quantity-label">kg</span>
            </div>
            <button onClick={increment} className="stepper-btn"><Plus size={16}/></button>
          </div>
          <div className="item-subtotal">
            Total: <span>${subtotal}</span>
          </div>
        </div>

        <div className="product-actions">
          <div className="product-price-box">
            <p>${product.price.toFixed(2)}</p>
            <p>per {product.unit}</p>
          </div>
          
          <button className="btn-add-cart" onClick={handleAdd}>
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
