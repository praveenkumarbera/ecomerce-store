import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const { items, total, dispatch } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container empty-cart">
        <div className="empty-cart-content">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const shipping = total > 999 ? 0 : 99;
  const tax = total * 0.18;
  const grandTotal = total + shipping + tax;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>
        </div>
      </div>
      <div className="container cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <Link to={`/products/${item._id}`}>{item.name}</Link>
                <p className="item-category">{item.category}</p>
              </div>
              <div className="cart-item-price">₹{Math.round(item.price).toLocaleString('en-IN')}</div>
              <div className="qty-selector">
                <button onClick={() => item.quantity > 1 ? dispatch({ type: 'UPDATE_QTY', payload: { id: item._id, qty: item.quantity - 1 } }) : dispatch({ type: 'REMOVE_ITEM', payload: item._id })}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item._id, qty: item.quantity + 1 } })}>+</button>
              </div>
              <div className="cart-item-subtotal">₹{Math.round(item.price * item.quantity).toLocaleString('en-IN')}</div>
              <button className="remove-btn" onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item._id })}>✕</button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>₹{Math.round(total).toLocaleString('en-IN')}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? <span className="free">FREE</span> : `₹${shipping}`}</span></div>
          <div className="summary-row"><span>Tax (18% GST)</span><span>₹{Math.round(tax).toLocaleString('en-IN')}</span></div>
          <div className="summary-divider" />
          <div className="summary-row total"><span>Total</span><span>₹{Math.round(grandTotal).toLocaleString('en-IN')}</span></div>
          {total < 999 && <p className="free-shipping-note">Add ₹{Math.round(999 - total).toLocaleString('en-IN')} more for free shipping!</p>}
          <button className="btn btn-primary checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout →</button>
          <button className="btn btn-outline clear-btn" onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
