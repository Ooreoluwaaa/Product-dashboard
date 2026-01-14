import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching product details:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Loading product details...</h2>
            </div>
        );
    }

    if (!product) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Product not found</h2>
                <Link to="/products">Back to Products</Link>
            </div>
        );
    }

    return (
        <div className="product-details-container" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <Link to="/products" style={{ display: 'inline-block', marginBottom: '2rem', textDecoration: 'none', color: '#646cff' }}>
                &larr; Back to Products
            </Link>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '3rem',
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img
                        src={product.image}
                        alt={product.title}
                        style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
                    />
                </div>

                <div>
                    <span style={{
                        display: 'inline-block',
                        background: '#e0e7ff',
                        color: '#3730a3',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '999px',
                        fontSize: '0.875rem',
                        textTransform: 'capitalize',
                        marginBottom: '1rem'
                    }}>
                        {product.category}
                    </span>

                    <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#111827' }}>{product.title}</h1>

                    <p style={{ fontSize: '1.5rem', color: '#4f46e5', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                        ${product.price}
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#374151' }}>Description</h3>
                        <p style={{ lineHeight: '1.6', color: '#6b7280' }}>{product.description}</p>
                    </div>

                    <button style={{
                        width: '100%',
                        padding: '1rem',
                        fontSize: '1.1rem',
                        backgroundColor: '#646cff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
