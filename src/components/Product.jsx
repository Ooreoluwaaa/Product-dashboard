import { useState, useEffect, useMemo } from 'react'
import ProductCard from './ProductCard'
import SkeletonCard from './SkeletonCard'
import FilterBar from './FilterBar'

function Product() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [categoryFilter, setCategoryFilter] = useState('all')
    const [sortOrder, setSortOrder] = useState('default')
    const [categories, setCategories] = useState([])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data)
                const uniqueCategories = [...new Set(data.map(p => p.category)), 'Bags']
                setCategories(uniqueCategories)
                setLoading(false)
            })
            .catch(err => {
                console.error("Failed to fetch products", err)
                setLoading(false)
            })
    }, [])

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products]

        if (categoryFilter !== 'all') {
            result = result.filter(p => p.category === categoryFilter)
        }

        if (sortOrder === 'asc') {
            result.sort((a, b) => a.price - b.price)
        }

        return result
    }, [products, categoryFilter, sortOrder])

    return (
        <div className="product-list-container">
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Our Products</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Browse and manage your inventory</p>
            </header>

            <FilterBar
                categories={categories}
                selectedCategory={categoryFilter}
                sortOrder={sortOrder}
                onCategoryChange={setCategoryFilter}
                onSortChange={setSortOrder}
            />

            <div className="grid">
                {loading ? (
                    // Show 8 skeleton cards while loading
                    Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
                ) : filteredAndSortedProducts.length > 0 ? (
                    filteredAndSortedProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products found</h2>
                        <p>Try adjusting your category filter.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Product
