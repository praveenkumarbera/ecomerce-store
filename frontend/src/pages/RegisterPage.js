import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './AuthPages.css';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created! Welcome!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p className="auth-subtitle">Join thousands of happy shoppers</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group"><label>Full Name</label><input type="text" placeholder="John Doe" value={form.name} onChange={change('name')} required /></div>
          <div className="form-group"><label>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={change('email')} required /></div>
          <div className="form-group"><label>Password</label><input type="password" placeholder="Min 6 characters" value={form.password} onChange={change('password')} required minLength={6} /></div>
          <div className="form-group"><label>Confirm Password</label><input type="password" placeholder="Repeat password" value={form.confirm} onChange={change('confirm')} required /></div>
          <button className="btn btn-primary auth-btn" type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
};

export default RegisterPage;
