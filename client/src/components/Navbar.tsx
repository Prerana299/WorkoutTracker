import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface NavbarProps {
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // goes to app.tsx to clear t
    onLogout(); 
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const linkStyle = (path: string): React.CSSProperties => ({
    color: isActive(path) ? '#ff6b35' : '#999',
    textDecoration: 'none',
    fontWeight: isActive(path) ? '600' : '400',
    padding: '10px 18px',
    borderRadius: '6px',
    background: isActive(path) ? 'rgba(255,107,53,0.08)' : 'transparent',
    transition: 'all 0.2s ease',
    fontSize: '14px',
    letterSpacing: '0.5px'
  });

  return (
    <nav style={{
      background: '#111',
      padding: '0 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid #222',
      height: '64px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'linear-gradient(135deg, #ff6b35, #ff8c5a)',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '18px',
          color: '#000'
        }}>
          W
        </div>
        <span style={{ 
          color: '#fff', 
          fontWeight: '700', 
          fontSize: '18px',
          letterSpacing: '1px'
        }}>
          WORKOUT<span style={{ color: '#ff6b35' }}>TRACKER</span>
        </span>
      </div>
      
      <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
        <Link to="/dashboard" style={linkStyle('/dashboard')}>Dashboard</Link>
        <Link to="/planner" style={linkStyle('/planner')}>Planner</Link>
        <Link to="/exercises" style={linkStyle('/exercises')}>Exercises</Link>
        <Link to="/progress" style={linkStyle('/progress')}>Progress</Link>
        <button onClick={handleLogout} style={{
          background: 'transparent',
          color: '#ff4444',
          border: '1px solid #ff4444',
          padding: '8px 20px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '500',
          fontSize: '13px',
          marginLeft: '15px',
          letterSpacing: '0.5px',
          transition: 'all 0.2s ease'
        }}>
          LOGOUT
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
