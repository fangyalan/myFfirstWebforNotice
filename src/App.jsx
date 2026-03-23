import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import NotificationDetail from './components/NotificationDetail';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        {/* <Route 
          path="/" 
          element={isLoggedIn ? <HomePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        /> */}
         <Route 
          path="/" 
          element={<HomePage user={user} onLogout={handleLogout} /> } 
        />
        <Route 
          path="/notification/:id" 
          element={isLoggedIn ? <NotificationDetail user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;