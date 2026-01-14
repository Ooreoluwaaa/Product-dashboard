import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-container" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div className="hero" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', background: '#646cff', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Oore's Shopping Complex
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '2.5rem', lineHeight: '1.6' }}>
                    Welcome to your one-stop destination for everything you need.
                    Explore our curated collection of products at unbeatable prices.
                </p>
                <Link to="/products">
                    <button style={{
                        fontSize: '1.2rem',
                        padding: '0.8em 2em',
                        backgroundColor: '#646cff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#535bf2'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#646cff'}
                    >
                        Shop Now
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default Home;
