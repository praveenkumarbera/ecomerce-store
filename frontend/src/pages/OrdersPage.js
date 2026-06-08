import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './OrdersPage.css';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.get('/orders/my').then(({ data }) => setOrders(data)).catch(console.error).finally(() => setLoading(false));
  }, [user, navigate]);

  const statusColor = { Pending: '#ffc107', Processing: '#007bff', Shipped: '#17a2b8', Delivered: '#28a745', Cancelled: '#dc3545' };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>My Orders</h1>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>
      </div>
      <div className="container orders-page">
        {orders.length === 0 ? (
          <div className="no-orders">
            <div className="empty-icon">📦</div>
            <h2>No orders yet</h2>
            <p>Start shopping to see your orders here.</p>
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div>
                    <p className="order-id">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <span className="order-status" style={{ background: statusColor[order.status] + '22', color: statusColor[order.status] }}>{order.status}</span>
                </div>
                <div className="order-items-preview">
                  {order.items.slice(0, 3).map((item, i) => (
                    <img key={i} src={item.image} alt={item.name} />
                  ))}
                  {order.items.length > 3 && <div className="more-items">+{order.items.length - 3}</div>}
                </div>
                <div className="order-footer">
                  <div className="order-meta">
                    <span>{order.items.reduce((a, i) => a + i.quantity, 0)} items</span>
                    <span>•</span>
                    <span>{order.isPaid ? '✅ Paid' : '⏳ Pending Payment'}</span>
                  </div>
                  <span className="order-total">₹{Math.round(order.totalPrice).toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
