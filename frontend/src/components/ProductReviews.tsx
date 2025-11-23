'use client';

import { useState, useEffect } from 'react';

interface Review {
    _id: string;
    user: { name: string };
    rating: number;
    comment: string;
    createdAt: string;
}

interface ProductReviewsProps {
    productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchReviews();
    }, [productId]);

    const fetchReviews = async () => {
        try {
            const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');
            const res = await fetch(`${BASE_URL}/api/reviews/product/${productId}`);
            if (res.ok) {
                const data = await res.json();
                setReviews(data);
            }
        } catch (error) {
            console.error('Error fetching reviews:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Yorum yapmak için giriş yapmalısınız.');
                setSubmitting(false);
                return;
            }

            const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');
            const res = await fetch(`${BASE_URL}/api/reviews/product/${productId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ rating, comment })
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Yorum gönderilemedi');
            }

            // Reset form and refresh reviews
            setComment('');
            setRating(5);
            setShowForm(false);
            fetchReviews();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="text-center py-4">Yorumlar yükleniyor...</div>;
    }

    return (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-lg mt-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">
                    Müşteri Yorumları ({reviews.length})
                </h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                >
                    {showForm ? 'İptal' : 'Yorum Yap'}
                </button>
            </div>

            {/* Review Form */}
            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 border border-gray-200 dark:border-zinc-700 rounded-lg">
                    {error && <p className="text-red-500 mb-3">{error}</p>}

                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">
                            Puanınız:
                        </label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    className={`text-3xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">
                            Yorumunuz:
                        </label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-zinc-700 rounded-md dark:bg-zinc-800 dark:text-zinc-50"
                            placeholder="Ürün hakkındaki düşüncelerinizi paylaşın..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                        {submitting ? 'Gönderiliyor...' : 'Yorumu Gönder'}
                    </button>
                </form>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
                {reviews.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                        Henüz yorum yapılmamış. İlk yorumu siz yapın!
                    </p>
                ) : (
                    reviews.map((review) => (
                        <div
                            key={review._id}
                            className="border-b border-gray-200 dark:border-zinc-700 pb-4 last:border-b-0"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-zinc-50">
                                        {review.user.name}
                                    </p>
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <span
                                                key={i}
                                                className={`text-lg ${i < review.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                                                    }`}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {new Date(review.createdAt).toLocaleDateString('tr-TR')}
                                </span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
