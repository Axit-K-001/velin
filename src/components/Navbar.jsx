import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav style={{
            padding: '1.5rem 0',
            position: 'sticky',
            top: 0,
            backgroundColor: 'rgba(248, 245, 240, 0.95)',
            backdropFilter: 'blur(10px)',
            zIndex: 100,
            borderBottom: '1px solid rgba(0,0,0,0.05)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* Mobile Menu Button */}
                <motion.button
                    className="mobile-menu-btn"
                    onClick={toggleMenu}
                    style={{ display: 'none' }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>

                {/* Logo */}
                <Link to="/">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            fontSize: '2rem',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            color: 'var(--color-coffee)'
                        }}
                    >
                        VELIN
                    </motion.div>
                </Link>

                {/* Desktop Links */}
                <div className="nav-links" style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active-link' : ''} style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                        <motion.span whileHover={{ y: -2 }}>HOME</motion.span>
                    </NavLink>
                    <NavLink to="/shop" className={({ isActive }) => isActive ? 'active-link' : ''} style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                        <motion.span whileHover={{ y: -2 }}>SHOP</motion.span>
                    </NavLink>
                    <NavLink to="/custom" className={({ isActive }) => isActive ? 'active-link' : ''} style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                        <motion.span whileHover={{ y: -2 }}>CUSTOM</motion.span>
                    </NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? 'active-link' : ''} style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                        <motion.span whileHover={{ y: -2 }}>ABOUT</motion.span>
                    </NavLink>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? 'active-link' : ''} style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                        <motion.span whileHover={{ y: -2 }}>CONTACT</motion.span>
                    </NavLink>
                </div>

                {/* User & Cart Icons */}
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontSize: '0.9rem', color: 'var(--color-coffee)' }}>Hi, {user.name}</span>
                            <button onClick={handleLogout} style={{ fontSize: '0.9rem', opacity: 0.7, cursor: 'pointer' }}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>LOGIN</Link>
                    )}

                    <Link to="/cart">
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                            style={{ position: 'relative', color: 'var(--color-coffee)' }}
                        >
                            <ShoppingBag size={24} strokeWidth={1.5} />
                            {cartCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    backgroundColor: 'var(--color-gold)',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    fontWeight: 'bold',
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {cartCount}
                                </span>
                            )}
                        </motion.div>
                    </Link>
                </div>
            </div>

            {/* Mobile Menu (Hidden by default via CSS media queries, but implemented here for logic) */}
            <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .mobile-nav-open { display: flex !important; flex-direction: column; position: absolute; top: 100%; left: 0; width: 100%; background: var(--color-bg); padding: 2rem; gap: 1.5rem; border-bottom: 1px solid rgba(0,0,0,0.1); }
        }
      `}</style>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-nav-open"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                    >
                        <NavLink to="/" onClick={toggleMenu}>HOME</NavLink>
                        <NavLink to="/shop" onClick={toggleMenu}>SHOP</NavLink>
                        <NavLink to="/custom" onClick={toggleMenu}>CUSTOM</NavLink>
                        <NavLink to="/about" onClick={toggleMenu}>ABOUT</NavLink>
                        <NavLink to="/contact" onClick={toggleMenu}>CONTACT</NavLink>
                        <hr style={{ borderColor: 'rgba(0,0,0,0.1)', width: '100%' }} />
                        {user ? (
                            <>
                                <span style={{ color: 'var(--color-coffee)' }}>Hi, {user.name}</span>
                                <button onClick={() => { handleLogout(); toggleMenu(); }} style={{ textAlign: 'left', fontSize: '1rem' }}>LOGOUT</button>
                            </>
                        ) : (
                            <NavLink to="/login" onClick={toggleMenu}>LOGIN / SIGNUP</NavLink>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
