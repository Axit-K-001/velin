import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        pincode: '',
        payment: 'upi'
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: location } });
        }
    }, [isAuthenticated, navigate, location]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            // Show success modal
            setShowSuccess(true);
            // Clear cart in background or after modal close
            clearCart();
        }, 2000);
    };

    const handleCloseSuccess = () => {
        setShowSuccess(false);
        navigate('/');
    };

    const shipping = cartTotal > 500 ? 0 : 50;

    if (!isAuthenticated) return null; // or loading spinner

    return (
        <div className="container" style={{ padding: '4rem 1.5rem', position: 'relative' }}>
            <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Checkout</h1>

            <style>{`
        .checkout-container {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
        }
        @media (max-width: 768px) {
          .checkout-container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
           /* Ensure generic inputs don't overflow */
           input, textarea {
             max-width: 100%;
           }
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
            <div className="checkout-container">
                {/* Form */}
                <div>
                    <h3 style={{ marginBottom: '1.5rem' }}>Shipping Details</h3>
                    <form id="checkout-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Full Name</label>
                            <input required name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email</label>
                            <input required type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Address</label>
                            <textarea required name="address" value={formData.address} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', minHeight: '80px' }} />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>City</label>
                                <input required name="city" value={formData.city} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Pincode</label>
                                <input required name="pincode" value={formData.pincode} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                            </div>
                        </div>

                        <h3 style={{ marginTop: '1rem', marginBottom: '1rem' }}>Payment</h3>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <label style={{ flex: 1, padding: '1rem', border: formData.payment === 'upi' ? '2px solid var(--color-coffee)' : '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', textAlign: 'center' }}>
                                <input type="radio" name="payment" value="upi" checked={formData.payment === 'upi'} onChange={handleChange} style={{ display: 'none' }} />
                                UPI
                            </label>
                            <label style={{ flex: 1, padding: '1rem', border: formData.payment === 'card' ? '2px solid var(--color-coffee)' : '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', textAlign: 'center' }}>
                                <input type="radio" name="payment" value="card" checked={formData.payment === 'card'} onChange={handleChange} style={{ display: 'none' }} />
                                Card
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            style={{
                                marginTop: '1rem',
                                padding: '1rem',
                                backgroundColor: 'var(--color-coffee)',
                                color: 'white',
                                fontWeight: 'bold',
                                borderRadius: '4px',
                                opacity: isProcessing ? 0.7 : 1
                            }}
                        >
                            {isProcessing ? 'Processing...' : `Pay ₹${cartTotal + shipping}`}
                        </button>
                    </form>
                </div>

                {/* Order Preview */}
                <div style={{ backgroundColor: '#FAFAFA', padding: '2rem', borderRadius: '8px', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Your Order</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span>{item.name} x {item.quantity}</span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ borderTop: '1px solid #ddd', paddingTop: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Subtotal</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Shipping</span>
                            <span>₹{shipping}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', marginTop: '1rem', fontSize: '1.1rem' }}>
                            <span>Total</span>
                            <span>₹{cartTotal + shipping}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Success Modal */}
            {showSuccess && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        padding: '3rem',
                        borderRadius: 'var(--radius-md)',
                        textAlign: 'center',
                        maxWidth: '400px',
                        width: '90%',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                        animation: 'fadeIn 0.3s ease-out'
                    }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem',
                            color: '#4CAF50'
                        }}>
                            <CheckCircle size={48} />
                        </div>
                        <h2 style={{ marginBottom: '1rem', color: '#2F4F3E' }}>Order Successful!</h2>
                        <p style={{ marginBottom: '2rem', opacity: 0.7 }}>
                            Your order has been placed successfully. A confirmation email has been sent to you.
                        </p>
                        <button
                            onClick={handleCloseSuccess}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                backgroundColor: '#4CAF50',
                                color: 'white',
                                fontWeight: 'bold',
                                borderRadius: 'var(--radius-sm)'
                            }}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Checkout;
