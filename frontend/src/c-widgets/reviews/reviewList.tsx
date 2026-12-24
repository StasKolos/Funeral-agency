'use client';

import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';

import type { ReviewItem } from '@/d-shared/data/reviewsItems';

import s from './reviews.module.scss';

const MAX_RATING = 5;
const STAR_PATH = 'M10 1.5 12.6 7 18.6 7.7 14.2 12 15.3 18 10 15 4.7 18 5.8 12 1.4 7.7 7.4 7Z';
const OVERFLOW_TOLERANCE = 1;

type ReviewTextProps = {
    author: string;
    isExpanded: boolean;
    onExpand: () => void;
    text: string;
};

const ReviewText = ({ text, author, isExpanded, onExpand }: ReviewTextProps) => {
    const [isExpandable, setIsExpandable] = useState(false);
    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const element = textRef.current;

        if (!element || isExpanded) return;

        const updateCanExpand = () => {
            setIsExpandable(element.scrollHeight > element.clientHeight + OVERFLOW_TOLERANCE);
        };

        updateCanExpand();

        const resizeObserver = new ResizeObserver(updateCanExpand);
        resizeObserver.observe(element);

        return () => resizeObserver.disconnect();
    }, [isExpanded, text]);

    return (
        <>
            <p
                className={clsx(s['text'], {
                    [s['text-clamped']]: !isExpanded,
                })}
                ref={textRef}
            >
                {text}
            </p>
            {isExpandable && !isExpanded && (
                <button
                    aria-label={`Показать отзыв полностью: ${author}`}
                    className={s['more-button']}
                    onClick={onExpand}
                    type={'button'}
                >
                    Далее
                </button>
            )}
        </>
    );
};

const ReviewList = ({ items }: { items: ReviewItem[] }) => {
    const [expandedReviewKey, setExpandedReviewKey] = useState<string | null>(null);

    return (
        <ul className={s['items']}>
            {items.map((review) => {
                const reviewKey = `${review.name}-${review.date}`;
                const isExpanded = expandedReviewKey === reviewKey;

                return (
                    <li
                        className={clsx(s['item'], {
                            [s['item-expanded']]: isExpanded,
                        })}
                        key={reviewKey}
                    >
                        <article>
                            <div className={s['author']}>
                                <div
                                    aria-hidden={'true'}
                                    className={s['avatar']}
                                >
                                    {review.initials}
                                </div>
                                <div>
                                    <h3>{review.name}</h3>
                                    <p>{review.date}</p>
                                </div>
                            </div>
                            <div
                                aria-label={`${review.rating} из ${MAX_RATING}`}
                                className={s['stars']}
                                role={'img'}
                            >
                                {Array.from({ length: MAX_RATING }).map((_, index) => (
                                    <svg
                                        aria-hidden={true}
                                        fill={index < review.rating ? 'currentColor' : 'none'}
                                        height={'1em'}
                                        key={index}
                                        stroke={'currentColor'}
                                        strokeLinejoin={'round'}
                                        viewBox={'0 0 20 20'}
                                        width={'1em'}
                                    >
                                        <path d={STAR_PATH} />
                                    </svg>
                                ))}
                            </div>
                            <ReviewText
                                author={review.name}
                                isExpanded={isExpanded}
                                onExpand={() => setExpandedReviewKey(reviewKey)}
                                text={review.text}
                            />
                        </article>
                    </li>
                );
            })}
        </ul>
    );
};

export default ReviewList;
