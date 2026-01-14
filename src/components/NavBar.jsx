import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            backgroundColor: '#ffffff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div className="logo">
                <Link to="/" style={{ textDecoration: 'none', color: '#333', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    <span style={{ color: '#646cff' }}>Oore's</span> Shop
                </Link>
            </div>
            <ul style={{
                display: 'flex',
                listStyle: 'none',
                gap: '2rem',
                margin: 0,
                padding: 0
            }}>
                <li>
                    <Link
                        to="/"
                        style={{
                            textDecoration: 'none',
                            color: location.pathname === '/' ? '#646cff' : '#333',
                            fontWeight: location.pathname === '/' ? 'bold' : 'normal'
                        }}
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link
                        to="/products"
                        style={{
                            textDecoration: 'none',
                            color: location.pathname === '/products' ? '#646cff' : '#333',
                            fontWeight: location.pathname === '/products' ? 'bold' : 'normal'
                        }}
                    >
                        Products
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
