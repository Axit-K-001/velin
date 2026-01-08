import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
                <p style={{ marginBottom: '2rem', opacity: 0.6 }}>Looks like you haven't added anything yet.</p>
                <Link to="/shop" style={{ textDecoration: 'underline', color: 'var(--color-coffee)' }}>Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

            <style>{`
                .cart-container {
                    display: grid;
                    grid-template-columns: 2fr 1fr;
                    gap: 3rem;
                }
                @media (max-width: 768px) {
                    .cart-container {
                        grid-template-columns: 1fr;
                        gap: 2rem;
                    }
                }
            `}</style>
            <div className="cart-container">
                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {cart.map(item => (
                        <div key={item.id} style={{
                            display: 'flex',
                            gap: '1.5rem',
                            padding: '1.5rem',
                            border: '1px solid #eee',
                            borderRadius: 'var(--radius-sm)'
                        }}>
                            <img src={item.image} alt={item.name} style={{ width: '80px', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />

                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)' }}>{item.name}</h3>
                                    <p style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</p>
                                </div>
                                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1rem' }}>{item.material}</p>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eee', borderRadius: '4px' }}>
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '5px 10px' }}><Minus size={14} /></button>
                                        <span style={{ width: '30px', textAlign: 'center', fontSize: '0.9rem' }}>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '5px 10px' }}><Plus size={14} /></button>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ color: '#e53e3e', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                                    >
                                        <Trash2 size={14} /> Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div style={{
                    padding: '2rem',
                    backgroundColor: '#FAFAFA',
                    borderRadius: 'var(--radius-md)',
                    height: 'fit-content'
                }}>
                    <button
                        onClick={() => navigate('/shop')}
                        style={{
                            width: '100%',
                            marginBottom: '1.5rem',
                            padding: '0.75rem',
                            backgroundColor: 'white',
                            color: 'var(--color-coffee)',
                            border: '1px solid var(--color-coffee)',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        ← Continue Shopping
                    </button>

                    <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Order Summary</h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Subtotal</span>
                        <span>₹{cartTotal}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Shipping</span>
                        <span>{cartTotal > 500 ? 'Free' : '₹50'}</span>
                    </div>

                    <div style={{ borderTop: '1px solid #ddd', margin: '1rem 0' }}></div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: 700, fontSize: '1.1rem' }}>
                        <span>Total</span>
                        <span>₹{cartTotal + (cartTotal > 500 ? 0 : 50)}</span>
                    </div>

                    <button
                        onClick={() => navigate('/checkout')}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            backgroundColor: 'var(--color-coffee)',
                            color: 'white',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: 600,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        Proceed to Checkout <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
