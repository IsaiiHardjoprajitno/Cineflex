import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Send, User } from 'lucide-react';
import ContentService from '../services/ContentService';

const ReviewSection = ({ contentId, user }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(10);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const data = await ContentService.getReviews(contentId);
      setReviews(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [contentId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    try {
      await ContentService.createReview({
        user_id: user.id,
        content_id: contentId,
        rating,
        comment
      });
      setComment('');
      fetchReviews();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ marginTop: '3rem' }}>
      <h3 className="section-header-accent" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
        Reviews & Ratings
      </h3>

      {user ? (
        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Your Rating:</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              {[...Array(10)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < rating ? '#FFB800' : 'none'}
                  stroke={i < rating ? '#FFB800' : 'var(--text-dim)'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setRating(i + 1)}
                />
              ))}
            </div>
            <span style={{ fontWeight: 700, color: '#FFB800' }}>{rating}/10</span>
          </div>
          <div style={{ position: 'relative' }}>
            <textarea
              placeholder="Write your thoughts..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{ minHeight: '100px', paddingRight: '3rem' }}
            />
            <button
              type="submit"
              disabled={isSubmitting || !comment.trim()}
              style={{
                position: 'absolute', bottom: '12px', right: '12px',
                width: '36px', height: '36px', borderRadius: '50%', padding: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      ) : (
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', marginBottom: '2rem', color: 'var(--text-muted)' }}>
          Please sign in to leave a review.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {reviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-dim)' }}>
            <MessageSquare size={32} style={{ marginBottom: '1rem', opacity: 0.3 }} />
            <p>No reviews yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '50%', 
                    background: 'var(--glass)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    {rev.profiles?.avatar_url ? (
                      <img src={rev.profiles.avatar_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <User size={16} color="var(--text-muted)" />
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{rev.profiles?.username || 'User'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{new Date(rev.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FFB800', fontWeight: 800 }}>
                  <Star size={14} fill="#FFB800" /> {rev.rating}
                </div>
              </div>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-main)' }}>
                {rev.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
