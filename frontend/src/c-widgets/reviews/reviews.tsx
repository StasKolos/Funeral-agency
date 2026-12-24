import clsx from 'clsx';
import Link from 'next/link';

import { reviewsItems, reviewsSummary, type ReviewItem } from '@/d-shared/data/reviewsItems';

import ReviewList from './reviewList';
import s from './reviews.module.scss';

type ReviewsProps = {
    highlighted?: boolean;
    items?: ReviewItem[] | undefined;
};

const Reviews = ({ highlighted = false, items = reviewsItems }: ReviewsProps) => (
    <section className={clsx('section-wrapper', s['wrapper'], highlighted && s['highlighted'])}>
        <div className={clsx('content-wrapper', 'content')}>
            <div className={'header'}>
                <p>Отзывы клиентов</p>
                <h2>Нам доверяют в сложные моменты</h2>
            </div>
            <div className={s['summary']}>
                <div>
                    <span>{reviewsSummary.rating}</span>
                    <p>{reviewsSummary.count} в 2ГИС</p>
                </div>
                <Link
                    aria-label={'Смотреть отзывы о компании в 2ГИС, откроется в новой вкладке'}
                    className={s['source-link']}
                    href={reviewsSummary.sourceUrl}
                    rel={'noopener noreferrer'}
                    target={'_blank'}
                >
                    Смотреть в 2ГИС
                </Link>
            </div>
            <ReviewList items={items} />
        </div>
    </section>
);

export default Reviews;
