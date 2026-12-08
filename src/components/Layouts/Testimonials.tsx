import React from 'react';
import useSWR from 'swr';
import { Star } from 'lucide-react';

/**
 * Real customer reviews from our Google Business Profile, via /api/getReviews.
 * Renders nothing until real reviews come back: never fall back to sample quotes.
 */

interface GoogleReview {
    reviewId: string;
    reviewer?: { displayName?: string; isAnonymous?: boolean };
    starRating?: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE';
    comment?: string;
    createTime?: string;
}

const stars: Record<NonNullable<GoogleReview['starRating']>, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

const fetcher = async (url: string): Promise<GoogleReview[]> => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Reviews request failed: ${res.status}`);
    const data = await res.json();
    return Array.isArray(data?.reviews) ? data.reviews : [];
};

export default function Testimonials() {
    const { data } = useSWR('/api/getReviews', fetcher, { revalidateOnFocus: false, shouldRetryOnError: false });
    const reviews = (data ?? []).filter((r) => r.comment?.trim() && r.starRating).slice(0, 6);

    if (reviews.length === 0) return null;

    return (
        <section aria-labelledby="reviews-heading" className="border-t border-white/5 bg-slate-950 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <h2 id="reviews-heading" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    What customers say
                </h2>
                <p className="mt-3 text-slate-400">Reviews from our Google Business Profile.</p>

                <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {reviews.map((review) => {
                        const rating = stars[review.starRating!];
                        const name = review.reviewer?.isAnonymous ? 'Google user' : review.reviewer?.displayName ?? 'Google user';
                        return (
                            <li key={review.reviewId} className="flex flex-col rounded-xl border border-white/10 p-6">
                                <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`}
                                            aria-hidden="true"
                                        />
                                    ))}
                                </div>
                                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">{review.comment}</blockquote>
                                <p className="mt-6 text-sm font-medium text-white">{name}</p>
                                {review.createTime && (
                                    <p className="text-sm text-slate-500">
                                        {new Date(review.createTime).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                                    </p>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
