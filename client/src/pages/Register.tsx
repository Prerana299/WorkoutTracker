import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface RegisterProps {
  onLogin: (token: string, userId: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/users/register', {
        username, email, password
      });
      onLogin(response.data.token, response.data.user.id);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '14px 16px',
    borderRadius: '8px', border: '1px solid #333',
    background: '#1a1a1a', color: '#fff',
    fontSize: '15px', outline: 'none',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ 
      maxWidth: '420px', margin: '80px auto', 
      padding: '45px', background: '#111',
      borderRadius: '16px', border: '1px solid #222'
    }}>
      <div style={{ marginBottom: '35px' }}>
        <h1 style={{ color: '#fff', margin: '0 0 8px 0', fontSize: '28px', fontWeight: '700' }}>
          Create Account
        </h1>
        <p style={{ color: '#666', margin: 0, fontSize: '14px' }}>
          Start your fitness journey today
        </p>
      </div>
      
      {error && (
        <div style={{ 
          background: 'rgba(255,68,68,0.1)', color: '#ff4444',
          padding: '12px', borderRadius: '8px',
          marginBottom: '20px', fontSize: '14px',
          border: '1px solid rgba(255,68,68,0.3)'
        }}>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {[
          { label: 'USERNAME', type: 'text', placeholder: 'Choose a username', value: username, setter: setUsername },
          { label: 'EMAIL', type: 'email', placeholder: 'Enter your email', value: email, setter: setEmail },
          { label: 'PASSWORD', type: 'password', placeholder: 'Create a password', value: password, setter: setPassword }
        ].map((field, i) => (
          <div key={i} style={{ marginBottom: '18px' }}>
            <label style={{ color: '#888', marginBottom: '6px', display: 'block', fontSize: '13px', fontWeight: '500' }}>
              {field.label}
            </label>
            <input
              type={field.type} placeholder={field.placeholder}
              value={field.value} onChange={(e) => field.setter(e.target.value)} required
              style={inputStyle}
            />
          </div>
        ))}
        <button type="submit" disabled={loading} style={{
          width: '100%', padding: '14px',
          background: loading ? '#333' : '#ff6b35',
          color: '#fff', border: 'none', borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '15px', fontWeight: '600',
          letterSpacing: '0.5px',
          marginTop: '5px'
        }}>
          {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '25px', color: '#666', fontSize: '14px' }}>
        Already have an account?{' '}
        <Link to="/login" style={{ color: '#ff6b35', fontWeight: '600', textDecoration: 'none' }}>
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default Register;
