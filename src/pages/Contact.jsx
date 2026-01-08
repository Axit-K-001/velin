import { Mail, Smartphone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container" style={{ padding: '6rem 1.5rem' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Get in Touch</h1>
            <p style={{ textAlign: 'center', opacity: 0.7, marginBottom: '4rem' }}>We'd love to hear from you. Questions, feedback, or just to talk books.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                <div style={{ backgroundColor: '#FAFAFA', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                    <h3 style={{ marginBottom: '2rem' }}>Send us a message</h3>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input placeholder="Your Name" style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                        <input placeholder="Your Email" type="email" style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                        <textarea placeholder="Your Message" style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', minHeight: '150px' }}></textarea>
                        <button style={{ padding: '1rem', backgroundColor: 'var(--color-coffee)', color: 'white', borderRadius: '4px', fontWeight: 'bold' }}>Send Message</button>
                    </form>
                </div>

                <div>
                    <h3 style={{ marginBottom: '2rem' }}>Contact Info</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--color-bg-subtle)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Mail size={20} color="var(--color-coffee)" />
                            </div>
                            <div>
                                <p style={{ fontWeight: 'bold' }}>Email</p>
                                <p style={{ opacity: 0.7 }}>hello@velin.com</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--color-bg-subtle)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Smartphone size={20} color="var(--color-coffee)" />
                            </div>
                            <div>
                                <p style={{ fontWeight: 'bold' }}>Phone / WhatsApp</p>
                                <p style={{ opacity: 0.7 }}>+91 98765 43210</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--color-bg-subtle)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <MapPin size={20} color="var(--color-coffee)" />
                            </div>
                            <div>
                                <p style={{ fontWeight: 'bold' }}>Studio</p>
                                <p style={{ opacity: 0.7 }}>12, Artisan Lane, Hauz Khas Village<br />New Delhi, India</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
