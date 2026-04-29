import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // ajax easy version

interface LoginProps {
  onLogin: (token: string, userId: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();   // Stop page refresh
    setLoading(true);     // Show loading state
    try {
      const response = await axios.post('http://localhost:8080/api/users/login', {
        email, password
      });
      onLogin(response.data.token, response.data.user.id);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '8px',
    border: '1px solid #333',
    background: '#1a1a1a',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease'
  };

  return (
    <div style={{ 
      maxWidth: '420px', 
      margin: '100px auto', 
      padding: '45px', 
      background: '#111',
      borderRadius: '16px',
      border: '1px solid #222'
    }}>
      <div style={{ marginBottom: '35px' }}>
        <h1 style={{ color: '#fff', margin: '0 0 8px 0', fontSize: '28px', fontWeight: '700' }}>
          Welcome Back
        </h1>
        <p style={{ color: '#666', margin: 0, fontSize: '14px' }}>
          Sign in to continue your fitness journey
        </p>
      </div>
      
      {error && (
        <div style={{ 
          background: 'rgba(255,68,68,0.1)', 
          color: '#ff4444', 
          padding: '12px', 
          borderRadius: '8px',
          marginBottom: '20px',
          fontSize: '14px',
          border: '1px solid rgba(255,68,68,0.3)'
        }}>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '18px' }}>
          <label style={{ color: '#888', marginBottom: '6px', display: 'block', fontSize: '13px', fontWeight: '500' }}>
            EMAIL
          </label>
          <input
            type="email" placeholder="Enter your email"
            value={email} onChange={(e) => setEmail(e.target.value)} required
            style={inputStyle}
          />
        </div>
        <div style={{ marginBottom: '25px' }}>
          <label style={{ color: '#888', marginBottom: '6px', display: 'block', fontSize: '13px', fontWeight: '500' }}>
            PASSWORD
          </label>
          <input
            type="password" placeholder="Enter your password"
            value={password} onChange={(e) => setPassword(e.target.value)} required
            style={inputStyle}
          />
        </div>
        <button type="submit" disabled={loading} style={{
          width: '100%', padding: '14px',
          background: loading ? '#333' : '#ff6b35',
          color: '#fff', border: 'none', borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '15px', fontWeight: '600',
          letterSpacing: '0.5px',
          transition: 'all 0.2s ease'
        }}>
          {loading ? 'SIGNING IN...' : 'SIGN IN'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '25px', color: '#666', fontSize: '14px' }}>
        Don't have an account?{' '}
        <Link to="/register" style={{ color: '#ff6b35', fontWeight: '600', textDecoration: 'none' }}>
          Create Account
        </Link>
      </p>
    </div>
  );
};

export default Login;
