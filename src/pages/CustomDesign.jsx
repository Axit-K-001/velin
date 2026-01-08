import { useState } from 'react';
import { motion } from 'framer-motion';
import { Type, PenTool } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CustomDesign = () => {
    const [text, setText] = useState('');
    const [author, setAuthor] = useState('');
    const [font, setFont] = useState('serif');
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        if (!text) {
            alert('Please enter a quote or text for your bookmark.');
            return;
        }

        const customProduct = {
            id: Date.now(),
            name: "Custom Bookmark",
            price: 249,
            image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop", // Placeholder background
            material: "Custom Leather",
            customText: text,
            customAuthor: author,
            customFont: font
        };

        addToCart(customProduct);
        alert('Custom bookmark added to cart!');
    };

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ marginBottom: '1rem' }}>Design Your Own</h1>
                <p style={{ opacity: 0.7 }}>Create a unique bookmark with your favorite quote.</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '4rem',
                alignItems: 'start'
            }}>
                {/* Preview Area */}
                <div style={{
                    backgroundColor: '#F2EFE9',
                    padding: '3rem',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    justifyContent: 'center',
                    minHeight: '500px'
                }}>
                    <div style={{
                        width: '120px',
                        height: '400px',
                        backgroundColor: '#8d6e63', // Leather color
                        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                        borderRadius: '4px',
                        padding: '2rem 1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'relative',
                        textAlign: 'center',
                        color: '#f0eec3', // Gold-ish text color
                        fontFamily: font === 'serif' ? 'var(--font-serif)' : 'var(--font-sans)'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '20px',
                            width: '4px',
                            height: '4px',
                            borderRadius: '50%',
                            backgroundColor: '#5d4037'
                        }}></div>

                        <p style={{
                            fontSize: '1.2rem',
                            lineHeight: '1.6',
                            fontStyle: font === 'serif' ? 'italic' : 'normal',
                            wordBreak: 'break-word',
                            width: '100%'
                        }}>
                            "{text || 'Your quote will appear here'}"
                        </p>

                        {author && (
                            <p style={{
                                marginTop: '1.5rem',
                                fontSize: '0.9rem',
                                opacity: 0.8
                            }}>
                                - {author}
                            </p>
                        )}
                    </div>
                </div>

                {/* Controls */}
                <div>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>1. Enter Your Quote</label>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Type your favorite quote here..."
                            maxLength={100}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                minHeight: '100px',
                                fontFamily: 'inherit'
                            }}
                        />
                        <p style={{ textAlign: 'right', fontSize: '0.8rem', opacity: 0.6, marginTop: '0.25rem' }}>{text.length}/100</p>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>2. Add Author (Optional)</label>
                        <input
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            placeholder="e.g. Oscar Wilde"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '3rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>3. Choose Style</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                onClick={() => setFont('serif')}
                                style={{
                                    flex: 1,
                                    padding: '1rem',
                                    border: `1px solid ${font === 'serif' ? 'var(--color-coffee)' : '#ddd'}`,
                                    backgroundColor: font === 'serif' ? 'var(--color-coffee)' : 'transparent',
                                    color: font === 'serif' ? 'white' : 'inherit',
                                    borderRadius: '4px',
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.1rem'
                                }}
                            >
                                Elegant Serif
                            </button>
                            <button
                                onClick={() => setFont('sans')}
                                style={{
                                    flex: 1,
                                    padding: '1rem',
                                    border: `1px solid ${font === 'sans' ? 'var(--color-coffee)' : '#ddd'}`,
                                    backgroundColor: font === 'sans' ? 'var(--color-coffee)' : 'transparent',
                                    color: font === 'sans' ? 'white' : 'inherit',
                                    borderRadius: '4px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '1rem'
                                }}
                            >
                                Modern Sans
                            </button>
                        </div>
                    </div>

                    <div style={{
                        padding: '1.5rem',
                        backgroundColor: '#FAFAFA',
                        borderRadius: 'var(--radius-sm)',
                        marginBottom: '2rem'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Base Price</span>
                            <span>₹149</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Custom Engraving</span>
                            <span>₹100</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '1rem',
                            borderTop: '1px solid #ddd',
                            paddingTop: '1rem',
                            fontWeight: 700,
                            fontSize: '1.2rem'
                        }}>
                            <span>Total</span>
                            <span>₹249</span>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAddToCart}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            backgroundColor: 'var(--color-coffee)',
                            color: 'white',
                            fontWeight: 700,
                            borderRadius: '4px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <PenTool size={20} />
                        Add Custom Design to Cart
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default CustomDesign;
