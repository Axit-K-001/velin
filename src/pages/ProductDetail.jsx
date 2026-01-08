import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Minus, Plus, ArrowLeft } from 'lucide-react';
import Reviews from '../components/Reviews';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const [quantity, setQuantity] = useState(1);

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <h2>Product not found</h2>
                <button onClick={() => navigate('/shop')} style={{ marginTop: '1rem', textDecoration: 'underline' }}>Back to Shop</button>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: location } });
            return;
        }
        addToCart(product, quantity);
    };

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <button
                onClick={() => navigate(-1)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '2rem',
                    opacity: 0.6
                }}
            >
                <ArrowLeft size={16} /> Back
            </button>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '4rem',
                alignItems: 'start'
            }}>
                {/* Image */}
                <div style={{
                    backgroundColor: '#F2EFE9',
                    padding: '2rem',
                    borderRadius: 'var(--radius-md)'
                }}>
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: '100%',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            borderRadius: 'var(--radius-sm)'
                        }}
                    />
                </div>

                {/* Details */}
                <div>
                    <span style={{
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        fontSize: '0.8rem',
                        color: 'var(--color-text-light)'
                    }}>
                        {product.category} Collection
                    </span>
                    <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--color-coffee)', fontWeight: 600, marginBottom: '2rem' }}>₹{product.price}</p>

                    <p style={{ lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: '2rem' }}>
                        {product.description}
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'auto 1fr',
                        gap: '1rem 3rem',
                        marginBottom: '2rem',
                        padding: '1.5rem',
                        backgroundColor: '#FAFAFA',
                        borderRadius: 'var(--radius-sm)'
                    }}>
                        <strong>Material:</strong> <span>{product.material}</span>
                        <strong>Size:</strong> <span>Standard (15cm x 5cm)</span>
                        <strong>Finish:</strong> <span>Premium Matte</span>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid #ddd',
                            borderRadius: 'var(--radius-sm)'
                        }}>
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                style={{ padding: '0.75rem' }}
                            >
                                <Minus size={16} />
                            </button>
                            <span style={{ width: '40px', textAlign: 'center' }}>{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                style={{ padding: '0.75rem' }}
                            >
                                <Plus size={16} />
                            </button>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                            style={{
                                flex: 1,
                                padding: '1rem',
                                backgroundColor: product.inStock ? 'var(--color-coffee)' : '#ccc',
                                color: 'white',
                                borderRadius: 'var(--radius-sm)',
                                fontWeight: 600,
                                letterSpacing: '0.05em',
                                cursor: product.inStock ? 'pointer' : 'not-allowed'
                            }}
                        >
                            {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
                        </button>
                    </div>

                    <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                        <p>🚚 Free shipping on orders over ₹500</p>
                        <p>↩️ 7-day return policy</p>
                    </div>
                </div>
            </div>

            <Reviews productReviews={product.reviews || []} />
        </div>
    );
};

export default ProductDetail;
