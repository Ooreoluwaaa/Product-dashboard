import React from 'react';
import '../index.css';

const SkeletonCard = () => {
    return (
        <div className="product-card skeleton" style={{ border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '8px', background: '#fff' }}>
            <div className="skeleton-image" style={{ height: '200px', background: '#f3f4f6', marginBottom: '1rem', borderRadius: '4px' }}></div>
            <div className="skeleton-text" style={{ height: '20px', width: '80%', background: '#f3f4f6', marginBottom: '0.5rem' }}></div>
            <div className="skeleton-text" style={{ height: '20px', width: '40%', background: '#f3f4f6', marginBottom: '0.5rem' }}></div>
            <div className="skeleton-text" style={{ height: '30px', width: '100px', background: '#f3f4f6', marginTop: '1rem', borderRadius: '8px' }}></div>
        </div>
    );
};

export default SkeletonCard;
