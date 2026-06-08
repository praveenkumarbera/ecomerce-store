import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard/ProductCard';
import './HomePage.css';

const categories = [
  { name: 'Electronics', icon: '💻', color: '#4a90e2' },
  { name: 'Clothing', icon: '👗', color: '#e24a90' },
  { name: 'Books', icon: '📚', color: '#e29050' },
  { name: 'Home', icon: '🏠', color: '#50a890' },
  { name: 'Sports', icon: '⚽', color: '#7b61ff' },
  { name: 'Beauty', icon: '✨', color: '#e2a050' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products/featured')
      .then(({ data }) => setFeatured(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">✦ New Arrivals 2025</p>
          <h1>Discover Products <br/>You'll <span className="hero-accent">Love</span></h1>
          <p className="hero-desc">Shop thousands of premium products with fast delivery and hassle-free returns.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">Shop Now →</Link>
            <Link to="/products?sort=rating" className="btn-outline-white">Top Rated</Link>
          </div>
          <div className="hero-stats">
            <div><strong>10K+</strong><span>Products</span></div>
            <div><strong>50K+</strong><span>Customers</span></div>
            <div><strong>4.8★</strong><span>Rating</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-img-main">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" alt="Shopping" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link key={cat.name} to={`/products?category=${cat.name}`} className="category-card" style={{ '--cat-color': cat.color }}>
                <div className="cat-icon">{cat.icon}</div>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Handpicked picks for you</p>
            </div>
            <Link to="/products" className="btn btn-outline">View All</Link>
          </div>
          {loading ? <div className="loading">Loading products...</div> : (
            <div className="products-grid">
              {featured.map((product) => <ProductCard key={product._id} product={product} />)}
            </div>
          )}
        </div>
      </section>

      <section className="promo-banner">
        <div className="container">
          <div className="promo-content">
            <h2>Free Shipping on Orders Over $100</h2>
            <p>Plus easy 30-day returns and secure checkout</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
