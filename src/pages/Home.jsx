import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { ArrowRight, BookOpen, Feather, Heart } from 'lucide-react';

const Home = () => {
    const featuredProducts = products.slice(0, 3);

    return (
        <div>
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                height: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                color: 'var(--color-ivory)'
            }}>
                {/* Background Image with Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2690&auto=format&fit=crop")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.4)',
                    zIndex: -1
                }}></div>

                <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <h1 style={{
                        fontSize: '4.5rem',
                        marginBottom: '1rem',
                        textShadow: '0 4px 10px rgba(0,0,0,0.3)',
                        color: 'var(--color-ivory)'
                    }}>
                        For those who live<br />between pages.
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        marginBottom: '2.5rem',
                        opacity: 0.9,
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 300
                    }}>
                        Handcrafted bookmarks for the modern intellectual.
                    </p>
                    <Link to="/shop" style={{
                        display: 'inline-block',
                        padding: '1rem 2.5rem',
                        backgroundColor: 'var(--color-ivory)',
                        color: 'var(--color-coffee)',
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        borderRadius: 'var(--radius-sm)',
                        transition: 'all 0.3s'
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                        Explore Collection
                    </Link>
                </div>
            </section>

            {/* Featured Section */}
            <section className="container" style={{ padding: '6rem 1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Curated Selections</h2>
                    <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--color-gold)', margin: '0 auto' }}></div>
                </div>

                <style>{`
                    .featured-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                        gap: 2.5rem;
                    }
                    @media (max-width: 768px) {
                        .featured-grid {
                            grid-template-columns: 1fr 1fr;
                            gap: 1rem;
                        }
                    }
                `}</style>
                <div className="featured-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <Link to="/shop" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--color-coffee)',
                        fontSize: '1.1rem',
                        borderBottom: '1px solid var(--color-coffee)',
                        paddingBottom: '4px'
                    }}>
                        View All Designs <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Why Velin Section */}
            <section style={{ backgroundColor: '#F2EFE9', padding: '6rem 0' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '4rem',
                        textAlign: 'center'
                    }}>
                        <div>
                            <div style={{
                                width: '60px', height: '60px',
                                backgroundColor: 'rgba(74, 52, 46, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem',
                                color: 'var(--color-coffee)'
                            }}>
                                <Feather size={28} />
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>Artisan Craft</h3>
                            <p style={{ opacity: 0.7 }}>Every bookmark is crafted with attention to detail, using premium materials that last a lifetime.</p>
                        </div>
                        <div>
                            <div style={{
                                width: '60px', height: '60px',
                                backgroundColor: 'rgba(74, 52, 46, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem',
                                color: 'var(--color-coffee)'
                            }}>
                                <BookOpen size={28} />
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>For Readers</h3>
                            <p style={{ opacity: 0.7 }}>Designed specifically for book lovers who appreciate the tactile experience of reading.</p>
                        </div>
                        <div>
                            <div style={{
                                width: '60px', height: '60px',
                                backgroundColor: 'rgba(74, 52, 46, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem',
                                color: 'var(--color-coffee)'
                            }}>
                                <Heart size={28} />
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>Made with Love</h3>
                            <p style={{ opacity: 0.7 }}>A portion of every sale goes towards supporting literacy programs in rural communities.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Join the Literary Circle</h2>
                <p style={{ marginBottom: '2rem', opacity: 0.7 }}>Subscribe for exclusive designs, book recommendations, and 10% off your first order.</p>
                <div style={{ maxWidth: '400px', margin: '0 auto', display: 'flex', gap: '1rem' }}>
                    <input
                        type="email"
                        placeholder="Your email address"
                        style={{
                            flex: 1,
                            padding: '0.75rem 1rem',
                            border: '1px solid #ddd',
                            borderRadius: 'var(--radius-sm)',
                            outline: 'none',
                            fontFamily: 'inherit'
                        }}
                    />
                    <button style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'var(--color-coffee)',
                        color: 'white',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: 500
                    }}>
                        Subscribe
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;
