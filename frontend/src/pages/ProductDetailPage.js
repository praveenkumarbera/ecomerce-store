import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { dispatch } = useCart();

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${id}`).then(({ data }) => setProduct(data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_ITEM', payload: product });
    toast.success(`${qty}x ${product.name} added to cart!`);
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (!product) return <div className="loading">Product not found.</div>;

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : null;

  return (
    <div className="container product-detail">
      <Link to="/products" className="back-link">← Back to Products</Link>
      <div className="product-detail-grid">
        <div className="product-images">
          <div className="main-image">
            <img src={product.image} alt={product.name} />
            {discount && <span className="discount-badge large">-{discount}% OFF</span>}
          </div>
        </div>
        <div className="product-detail-info">
          <span className="detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-rating">
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>
          <div className="detail-price">
            <span className="detail-current-price">₹{Math.round(product.price).toLocaleString('en-IN')}</span>
            {product.originalPrice && <span className="detail-original-price">₹{Math.round(product.originalPrice).toLocaleString('en-IN')}</span>}
            {discount && <span className="detail-saving">Save {discount}%</span>}
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-meta">
            {product.brand && <div><strong>Brand:</strong> {product.brand}</div>}
            <div><strong>Status:</strong>
              <span className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
                {product.stock > 0 ? ` In Stock (${product.stock} left)` : ' Out of Stock'}
              </span>
            </div>
          </div>
          {product.stock > 0 && (
            <div className="detail-actions">
              <div className="qty-selector">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
              </div>
              <button className="btn btn-primary add-to-cart-large" onClick={handleAddToCart}>🛒 Add to Cart</button>
            </div>
          )}
          <Link to="/cart" className="btn btn-dark view-cart-btn">View Cart</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
