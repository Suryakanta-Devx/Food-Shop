import React, { useState } from 'react';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import CartModal from './components/CartModal';
import { categories } from './data/products';
import { Leaf, Mail, Phone, MapPin, ShoppingCart } from 'lucide-react';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product, quantity) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
    // Optional: could open cart immediately here
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (isNaN(newQuantity) || newQuantity < 0.2) return;
    setCart(prevCart => prevCart.map(item => 
      item.product.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const totalItems = cart.length;

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar hide-on-print">
        <div className="container navbar-inner">
          <div className="brand-logo">
            <div className="brand-icon">
              <Leaf size={24} />
            </div>
            <span className="brand-text">
              Farmers<span>Fresh</span>
            </span>
          </div>
          
          <div className="nav-links">
            <a href="#vegetables" className="nav-link">Vegetables</a>
            <a href="#fruits" className="nav-link">Fruits</a>
            <a href="#groceries" className="nav-link">Groceries</a>
          </div>
          
          <button className="btn btn-primary cart-nav-btn" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={18} /> Cart ({totalItems})
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content hide-on-print">
        <Hero />
        
        <div className="sections-wrapper">
          <div className="container section-header">
            <p className="section-subtitle">Shop by Category</p>
            <h2 className="section-title">Our Fresh Selection</h2>
            <div className="section-divider"></div>
          </div>
          
          {categories.map((category) => (
            <CategorySection key={category.id} category={category} addToCart={addToCart} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer hide-on-print">
        <div className="container">
          <div className="footer-grid">
            <div>
               <div className="footer-brand">
                <div className="brand-icon-secondary">
                  <Leaf size={24} />
                </div>
                <span className="brand-text">
                  Farmers<span className="secondary">Fresh</span>
                </span>
              </div>
              <p className="footer-desc">
                Bringing the best of nature directly to your doorstep. Fresh, organic, and locally sourced every single day.
              </p>
            </div>
            
            <div>
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#vegetables">Vegetables</a></li>
                <li><a href="#fruits">Fruits</a></li>
                <li><a href="#groceries">Dairy & Groceries</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="footer-title">Contact Us</h3>
              <ul className="footer-links">
                <li className="contact-item">
                  <MapPin size={20} />
                  <span>123 Market Street, Organic Valley, NY 10001</span>
                </li>
                <li className="contact-item">
                  <Phone size={20} />
                  <span>(555) 123-4567</span>
                </li>
                <li className="contact-item">
                  <Mail size={20} />
                  <span>hello@farmersfresh.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Farmers Fresh Market. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cart Modal overlaying everything via z-index */}
      <CartModal 
        cart={cart}
        isCartOpen={isCartOpen}
        closeCart={() => setIsCartOpen(false)}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
      />
    </div>
  );
}

export default App;
