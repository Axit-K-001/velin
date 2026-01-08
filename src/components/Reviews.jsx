import { useState } from 'react';
import { Star, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Reviews = ({ productReviews = [] }) => {
    const [reviews, setReviews] = useState(productReviews);
    const [newRating, setNewRating] = useState(0);
    const [newComment, setNewComment] = useState('');
    const [hoverRating, setHoverRating] = useState(0);
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isAuthenticated) return;

        if (newRating === 0) {
            alert("Please select a rating.");
            return;
        }

        const newReview = {
            id: Date.now(),
            user: user.name,
            rating: newRating,
            comment: newComment,
            date: new Date().toISOString().split('T')[0]
        };

        setReviews([newReview, ...reviews]);
        setNewRating(0);
        setNewComment('');
    };

    const handleRatingClick = (star) => {
        setNewRating(star);
    };

    const averageRating = reviews.length > 0
        ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
        : 0;

    return (
        <div style={{ marginTop: '6rem', borderTop: '1px solid #eee', paddingTop: '4rem' }}>
            <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                Customer Reviews
                {reviews.length > 0 && (
                    <span style={{ fontSize: '1rem', fontWeight: 400, opacity: 0.7 }}>
                        ({averageRating} ★ / {reviews.length} reviews)
                    </span>
                )}
            </h2>

            {/* Review Form */}
            <div style={{
                backgroundColor: '#FAFAFA',
                padding: '2rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '3rem'
            }}>
                {isAuthenticated ? (
                    <form onSubmit={handleSubmit}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Write a Review</h3>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Rating</label>
                            <div style={{ display: 'flex', gap: '5px' }}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={24}
                                        fill={star <= (hoverRating || newRating) ? "var(--color-gold)" : "none"}
                                        color={star <= (hoverRating || newRating) ? "var(--color-gold)" : "#ccc"}
                                        style={{ cursor: 'pointer' }}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        onClick={() => handleRatingClick(star)}
                                    />
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Review</label>
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Share your thoughts..."
                                required
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', minHeight: '100px' }}
                            />
                        </div>

                        <button
                            type="submit"
                            style={{
                                padding: '0.75rem 1.5rem',
                                backgroundColor: 'var(--color-coffee)',
                                color: 'white',
                                borderRadius: '4px',
                                fontWeight: 'bold'
                            }}
                        >
                            Submit Review
                        </button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center', padding: '1rem' }}>
                        <p style={{ marginBottom: '1rem' }}>Please log in to write a review.</p>
                        <button
                            onClick={() => navigate('/login')}
                            style={{
                                padding: '0.75rem 1.5rem',
                                backgroundColor: 'var(--color-coffee)',
                                color: 'white',
                                borderRadius: '4px'
                            }}
                        >
                            Login
                        </button>
                    </div>
                )}
            </div>

            {/* Reviews List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {reviews.length > 0 ? (
                    reviews.map(review => (
                        <div key={review.id} style={{ paddingBottom: '2rem', borderBottom: '1px solid #f1f1f1' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{
                                        width: '32px', height: '32px',
                                        backgroundColor: '#eee', borderRadius: '50%',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <User size={16} opacity={0.6} />
                                    </div>
                                    <span style={{ fontWeight: 'bold' }}>{review.user}</span>
                                </div>
                                <span style={{ fontSize: '0.85rem', opacity: 0.5 }}>{review.date}</span>
                            </div>

                            <div style={{ display: 'flex', gap: '2px', marginBottom: '0.75rem' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        fill={i < review.rating ? "var(--color-gold)" : "none"}
                                        color={i < review.rating ? "var(--color-gold)" : "#e0e0e0"}
                                    />
                                ))}
                            </div>

                            <p style={{ lineHeight: '1.6', opacity: 0.8 }}>{review.comment}</p>
                        </div>
                    ))
                ) : (
                    <p style={{ opacity: 0.6, fontStyle: 'italic' }}>No reviews yet. Be the first to review!</p>
                )}
            </div>
        </div>
    );
};

export default Reviews;
