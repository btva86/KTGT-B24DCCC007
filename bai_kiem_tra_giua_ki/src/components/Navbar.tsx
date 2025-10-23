// src/components/Navbar.tsx

import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#333',
    color: 'white',
  };

  const linkStyle = ({ isActive }: { isActive: boolean }): React.CSSProperties => ({
    color: 'white',
    textDecoration: 'none',
    margin: '0 10px',
    padding: '5px',
    borderBottom: isActive ? '2px solid white' : 'none', // Active link
  });

  return (
    <nav style={navStyle}>
      <div style={{ fontSize: '1.5em', fontWeight: 'bold' }}>BLOG KTGK</div>
      <div>
        <NavLink to="/" style={linkStyle}>
          Trang Chủ
        </NavLink>
        <NavLink to="/posts/create" style={linkStyle}>
          <button style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#5cb85c', color: 'white', border: 'none', borderRadius: '4px' }}>
            Viết bài mới
          </button>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;