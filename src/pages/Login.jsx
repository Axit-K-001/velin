import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/";

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            navigate(from, { replace: true });
        }
    };

    return (
        <div className="container" style={{ padding: '6rem 1.5rem', maxWidth: '500px' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Login</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: '#FAFAFA', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                </div>
                <button type="submit" style={{ padding: '1rem', backgroundColor: 'var(--color-coffee)', color: 'white', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer' }}>
                    Sign In
                </button>
                <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                    Don't have an account? <Link to="/signup" style={{ color: 'var(--color-coffee)', fontWeight: 'bold' }}>Sign up</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
