import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleAddToCart = (e) => {
        e.stopPropagation();
        if (!isAuthenticated) {
            navigate('/login', { state: { from: location } });
            return;
        }
        addToCart(product);
    };

    return (
        <div
            className="product-card"
            onClick={() => navigate(`/product/${product.id}`)}
            style={{
                cursor: 'pointer',
                group: 'card',
            }}
        >
            <div style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 'var(--radius-sm)',
                aspectRatio: '3/4',
                marginBottom: '1rem',
                backgroundColor: '#e5e5e5'
            }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                {!product.inStock && (
                    <div style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        padding: '4px 8px',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        Sold Out
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h3 style={{
                        fontSize: '1.2rem',
                        fontFamily: 'var(--font-serif)',
                        marginBottom: '0.25rem',
                        color: 'var(--color-charcoal)'
                    }}>
                        {product.name}
                    </h3>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{product.material} Finish</p>
                </div>
                <p style={{ fontWeight: 600, color: 'var(--color-coffee)' }}>₹{product.price}</p>
            </div>

            <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                style={{
                    marginTop: '1rem',
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: product.inStock ? 'var(--color-bg-subtle)' : '#f3f3f3',
                    border: '1px solid transparent',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    color: product.inStock ? 'var(--color-coffee)' : '#ccc',
                    transition: 'all 0.2s',
                    cursor: product.inStock ? 'pointer' : 'not-allowed'
                }}
                onMouseOver={(e) => product.inStock && (e.currentTarget.style.backgroundColor = '#e5e2da')}
                onMouseOut={(e) => product.inStock && (e.currentTarget.style.backgroundColor = 'var(--color-bg-subtle)')}
            >
                <ShoppingCart size={16} />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
        </div>
    );
};

export default ProductCard;
