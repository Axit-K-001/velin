import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Shop = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Classic', 'Minimal', 'Quotes', 'Art'];

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>The Collection</h1>
                <p style={{ opacity: 0.7 }}>Timeless pieces to mark your journey.</p>
            </div>

            {/* Filters */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem',
                marginBottom: '4rem',
                flexWrap: 'wrap'
            }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        style={{
                            padding: '0.5rem 1.5rem',
                            borderRadius: '2rem',
                            border: `1px solid ${filter === cat ? 'var(--color-coffee)' : '#ddd'}`,
                            backgroundColor: filter === cat ? 'var(--color-coffee)' : 'transparent',
                            color: filter === cat ? 'white' : 'var(--color-text-main)',
                            transition: 'all 0.2s'
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <style>{`
                .shop-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 2.5rem;
                }
                @media (max-width: 768px) {
                    .shop-grid {
                        grid-template-columns: 1fr 1fr;
                        gap: 1rem;
                    }
                }
            `}</style>
            {filteredProducts.length > 0 ? (
                <div className="shop-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem', opacity: 0.6 }}>
                    No products found in this category.
                </div>
            )}
        </div>
    );
};

export default Shop;
