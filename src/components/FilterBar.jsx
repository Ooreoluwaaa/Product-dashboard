import React from 'react';

const FilterBar = ({ categories, selectedCategory, sortOrder, onCategoryChange, onSortChange }) => {
    return (
        <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#fff',
            padding: '1rem',
            borderRadius: '12px',
            boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)'
        }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <label style={{ fontWeight: '500' }}>Category:</label>
                <select
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    style={{
                        padding: '0.5rem',
                        borderRadius: '6px',
                        border: '1px solid #d1d5db',
                        textTransform: 'capitalize'
                    }}
                >
                    <option value="all">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <label style={{ fontWeight: '500' }}>Sort by:</label>
                <select
                    value={sortOrder}
                    onChange={(e) => onSortChange(e.target.value)}
                    style={{
                        padding: '0.5rem',
                        borderRadius: '6px',
                        border: '1px solid #d1d5db'
                    }}
                >
                    <option value="default">Default</option>
                    <option value="asc">Price: Low to High</option>
                </select>
            </div>
        </div>

    );
};

export default FilterBar;
