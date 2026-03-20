import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Subscribe from './pages/Subscribe';
import Scores from './pages/Scores';
import Draws from './pages/Draws';
import Charity from './pages/Charity';
import Admin from './pages/Admin';
import Layout from './components/Layout';

const PrivateRoute = ({ children, user, requireAdmin = false }) => {
  const token = localStorage.getItem('token');
  
  if (!token || !user) {
    return <Navigate to="/login" />;
  }
  
  if (requireAdmin && !user.is_admin) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
};

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes inside Layout */}
        <Route element={<PrivateRoute user={user}><Layout user={user} setUser={setUser} /></PrivateRoute>}>
          <Route path="/dashboard" element={<Dashboard user={user} setUser={setUser} />} />
          <Route path="/subscribe" element={<Subscribe user={user} setUser={setUser} />} />
          <Route path="/scores" element={<Scores user={user} />} />
          <Route path="/draws" element={<Draws user={user} />} />
          <Route path="/charity" element={<Charity user={user} setUser={setUser} />} />
          <Route path="/admin" element={<PrivateRoute user={user} requireAdmin={true}><Admin /></PrivateRoute>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
