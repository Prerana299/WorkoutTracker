import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import WorkoutPlanner from './pages/WorkoutPlanner';
import ExerciseLibrary from './pages/ExerciseLibrary';
import Progress from './pages/Progress';
import Navbar from './components/Navbar';

const quotes = [
  "NO PAIN, NO GAIN",
  "STRONGER THAN YESTERDAY",
  "BEAST MODE ACTIVATED",
  "ONE MORE REP",
  "FOCUS. DISCIPLINE. RESULTS.",
  "CHAMPIONS ARE MADE IN THE GYM",
  "PUSH YOUR LIMITS",
  "GIVE 100% EVERY TIME"
];

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [userId, setUserId] = useState(localStorage.getItem('userId') || '');
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const handleLogin = (newToken: string, newUserId: string) => {
    setToken(newToken);
    setUserId(newUserId);
    localStorage.setItem('token', newToken);
    localStorage.setItem('userId', newUserId);
  };

  const handleLogout = () => {
    setToken('');
    setUserId('');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
  };

  const isAuthenticated = !!token;

  return (
    <BrowserRouter>
      <div style={{ 
        minHeight: '100vh', 
        background: '#0d0d0d',
        color: '#e0e0e0',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        {isAuthenticated && <Navbar onLogout={handleLogout} />}
        <div style={{ padding: '30px', maxWidth: '1300px', margin: '0 auto' }}>
          {isAuthenticated && quote && (
            <div style={{
              textAlign: 'center',
              padding: '18px',
              marginBottom: '25px',
              background: 'linear-gradient(135deg, #1a1a1a, #2a2a2a)',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: '600',
              color: '#ff6b35',
              border: '1px solid #333',
              letterSpacing: '2px'
            }}>
              {quote}
            </div>
          )}
          <Routes>
            <Route path="/login" element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
            } />
            <Route path="/register" element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <Register onLogin={handleLogin} />
            } />
            <Route path="/dashboard" element={
              isAuthenticated ? <Dashboard token={token} userId
              ={userId} /> : <Navigate to="/login" />
            } />
            <Route path="/planner" element={
              isAuthenticated ? <WorkoutPlanner token={token} userId={userId} /> : <Navigate to="/login" />
            } />
            <Route path="/exercises" element={
              isAuthenticated ? <ExerciseLibrary token={token} /> : <Navigate to="/login" />
            } />
            <Route path="/progress" element={
              isAuthenticated ? <Progress token={token} userId={userId} /> : <Navigate to="/login" />
            } />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
