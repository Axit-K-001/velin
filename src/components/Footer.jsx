import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--color-coffee)',
            color: 'var(--color-ivory)',
            padding: '4rem 0 2rem',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    {/* Brand */}
                    <div>
                        <h3 style={{ color: 'var(--color-ivory)', marginBottom: '1rem' }}>VELIN</h3>
                        <p style={{ opacity: 0.8, fontStyle: 'italic', marginBottom: '1.5rem' }}>
                            "For those who live between pages."
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Instagram size={20} style={{ cursor: 'pointer', opacity: 0.8 }} />
                            <Facebook size={20} style={{ cursor: 'pointer', opacity: 0.8 }} />
                            <Twitter size={20} style={{ cursor: 'pointer', opacity: 0.8 }} />
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', marginBottom: '1.5rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Shop</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <Link to="/shop" style={{ opacity: 0.8 }}>All Bookmarks</Link>
                            <Link to="/shop?cat=leather" style={{ opacity: 0.8 }}>Leather Collection</Link>
                            <Link to="/shop?cat=metal" style={{ opacity: 0.8 }}>Metal Work</Link>
                            <Link to="/shop?cat=art" style={{ opacity: 0.8 }}>Art Series</Link>
                        </div>
                    </div>

                    {/* Help */}
                    <div>
                        <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', marginBottom: '1.5rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Help</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <Link to="/contact" style={{ opacity: 0.8 }}>Contact Us</Link>
                            <Link to="/return-policy" style={{ opacity: 0.8 }}>Return & Refund Policy</Link>
                            <Link to="#" style={{ opacity: 0.8 }}>FAQ</Link>
                            <Link to="#" style={{ opacity: 0.8 }}>Privacy Policy</Link>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    fontSize: '0.9rem',
                    opacity: 0.6
                }}>
                    &copy; {new Date().getFullYear()} VELIN. All rights reserved. Made with ❤️ for readers.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
