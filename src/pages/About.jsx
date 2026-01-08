const About = () => {
    return (
        <div className="container" style={{ padding: '6rem 1.5rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '2rem' }}>About VELIN</h1>
                <p style={{ fontSize: '1.25rem', lineHeight: '1.8', opacity: 0.8, marginBottom: '2rem' }}>
                    VELIN was born from a simple love: the love of holding a physical book. In a world that is increasingly digital, we believe in preserving the sanctity of the printed page.
                </p>
                <div style={{ height: '400px', overflow: 'hidden', borderRadius: 'var(--radius-md)', marginBottom: '3rem' }}>
                    <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2000&auto=format&fit=crop" alt="Bookshelf" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                <h2 style={{ marginBottom: '1rem' }}>Our Philosophy</h2>
                <p style={{ opacity: 0.8, lineHeight: '1.8', marginBottom: '2rem' }}>
                    We don't just sell bookmarks; we create companions for your literary journeys. Each piece is designed to be as enduring as the stories they hold. We use sustainable materials and work with local artisans to bring you products that feel good in your hands and look beautiful between your pages.
                </p>
            </div>
        </div>
    );
};

export default About;
