import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <div className="product-card" style={{
            border: '1px solid #e5e7eb',
            padding: '1rem',
            borderRadius: '12px',
            background: '#fff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
        }}>
            <div className="image-container" style={{ display: 'flex', justifyContent: 'center', height: '200px', padding: '10px' }}>
                <Link to={`/products/${product.id}`} style={{ display: 'contents' }}>
                    <img
                        src={product.image}
                        alt={product.title}
                        style={{ maxHeight: '100%', objectFit: 'contain', cursor: 'pointer' }}
                    />
                </Link>
            </div>

            <div className="content">
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={product.title}>
                    <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {product.title}
                    </Link>
                </h3>
                <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold', fontSize: '1.2rem', color: '#4f46e5' }}>
                    ${product.price}
                </p>
                <span style={{
                    background: '#e0e7ff',
                    color: '#3730a3',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '999px',
                    fontSize: '0.875rem',
                    textTransform: 'capitalize'
                }}>
                    {product.category}
                </span>
            </div>

            <button
                onClick={() => setShowDetails(!showDetails)}
                style={{ width: '100%' }}
            >
                {showDetails ? 'Hide Details' : 'Show Details'}
            </button>

            {showDetails && (
                <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.5' }}>
                    {product.description}
                </div>
            )}
        </div>
    );
};

export default ProductCard;
