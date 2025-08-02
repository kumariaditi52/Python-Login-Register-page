import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Nav = ({ showLogout, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">MyApp</div>
      <div className="navbar-links">
        <Link to="/home">Home</Link>
        {showLogout ? (
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Nav;
