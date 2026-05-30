import React from 'react';
import { X, Trash2, Printer } from 'lucide-react';

const CartModal = ({ cart, isCartOpen, closeCart, removeFromCart, updateQuantity }) => {
  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handlePrint = () => {
    window.print();
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={closeCart}></div>
      <div className="cart-sidebar">
        
        {/* Web UI Header */}
        <div className="cart-header hide-on-print">
          <h2>Your Cart</h2>
          <button onClick={closeCart} className="btn-close-cart"><X size={24} /></button>
        </div>

        {/* Printable Invoice Header */}
        <div className="print-header print-only">
          <img src="/src/assets/assets.png" alt="Logo" className="print-logo" />
          <h1>Framer Fresher Market</h1>
          <p>123 Market Street, Organic Valley, NY 10001</p>
          <h2>Official Receipt</h2>
          <p>Date: {new Date().toLocaleDateString()}</p>
          <hr />
        </div>

        {/* Cart Items List */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty hide-on-print">Your cart is empty.</div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.product.name}</h4>
                  <p className="cart-item-price">${item.product.price.toFixed(2)}/kg</p>
                </div>
                
                <div className="cart-item-quantity hide-on-print">
                  <input 
                    type="number" 
                    min="0.2" max="200" step="0.1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product.id, parseFloat(e.target.value))}
                  />
                  <span>kg</span>
                </div>
                
                <div className="cart-item-total">
                  {/* Shows static weight on print */}
                  <span className="print-only" style={{marginRight: '1rem'}}>
                    {item.quantity.toFixed(1)} kg
                  </span>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
                
                <button 
                  className="btn-remove hide-on-print" 
                  onClick={() => removeFromCart(item.product.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
          
          <div className="cart-actions hide-on-print">
            <button className="btn btn-primary" onClick={handlePrint} disabled={cart.length === 0}>
              <Printer size={18} /> Download Receipt
            </button>
          </div>

          <div className="print-footer print-only">
            <hr />
            <p style={{textAlign: 'center', marginTop: '1rem', fontWeight: 600}}>
              "Radha Krishna To All Customers"
            </p>
            <p style={{textAlign: 'center'}}>Thank you for shopping with us!</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default CartModal;
