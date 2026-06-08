import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard/ProductCard';
import './ProductsPage.css';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys'];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page')) || 1;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products', { params: { keyword, category, sort, page, limit: 12 } });
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }, [keyword, category, sort, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    params.delete('page');
    setSearchParams(params);
  };

  const setPage = (p) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', p);
    setSearchParams(params);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>{category || 'All Products'}</h1>
          <p>{total} products found{keyword ? ` for "${keyword}"` : ''}</p>
        </div>
      </div>
      <div className="container products-layout">
        <aside className="filters-sidebar">
          <div className="filter-group">
            <h3>Categories</h3>
            <button className={`filter-btn ${!category ? 'active' : ''}`} onClick={() => updateParam('category', '')}>All</button>
            {CATEGORIES.map((cat) => (
              <button key={cat} className={`filter-btn ${category === cat ? 'active' : ''}`} onClick={() => updateParam('category', cat)}>{cat}</button>
            ))}
          </div>
          <div className="filter-group">
            <h3>Sort By</h3>
            {[{ value: '', label: 'Newest' }, { value: 'price_asc', label: 'Price: Low to High' }, { value: 'price_desc', label: 'Price: High to Low' }, { value: 'rating', label: 'Top Rated' }].map((option) => (
              <button key={option.value} className={`filter-btn ${sort === option.value ? 'active' : ''}`} onClick={() => updateParam('sort', option.value)}>{option.label}</button>
            ))}
          </div>
        </aside>
        <div className="products-main">
          {loading ? <div className="loading">Loading products...</div> : products.length === 0 ? (
            <div className="empty-state"><p>😕 No products found. Try different filters.</p></div>
          ) : (
            <>
              <div className="products-grid">
                {products.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>
              {pages > 1 && (
                <div className="pagination">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                    <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
