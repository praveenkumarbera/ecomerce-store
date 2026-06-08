import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ITEM', payload: product });
    toast.success(`${product.name} added to cart!`);
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : null;

  return (
    <Link
      to={`/products/${product._id}`}
      className="product-card"
    >
      <div className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        {discount && (
          <span className="discount-badge">
            -{discount}%
          </span>
        )}

        {product.stock === 0 && (
          <div className="out-of-stock-overlay">
            Out of Stock
          </div>
        )}
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3 className="product-name">
          {product.name}
        </h3>

        <div className="product-rating">
          {'★'.repeat(Math.round(product.rating))}
          {'☆'.repeat(5 - Math.round(product.rating))}
          <span className="rating-count">
            ({product.numReviews})
          </span>
        </div>

        <div className="product-footer">
          <div className="product-price">
            <span className="current-price">
              ₹{Math.round(product.price).toLocaleString('en-IN')}
            </span>

            {product.originalPrice && (
              <span className="original-price">
                ₹{Math.round(product.originalPrice).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? '—' : '+'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
