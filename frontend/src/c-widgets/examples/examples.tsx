'use client';

import clsx from 'clsx';

import { examplesItems } from '@/d-shared/data/examplesItems';
import ImageWithSkeleton from '@/d-shared/ui/imageWithSkeleton/imageWithSkeleton';
import { openImageGallery } from '@/d-shared/utils/openImageGallery';

import s from './examples.module.scss';

const featuredWorks = [
    { src: '/examples-10.webp', alt: 'Участок с плиткой, гранитным цоколем и скамьёй' },
    { src: '/examples-7.webp', alt: 'Светлая отсыпка и гранитное ограждение' },
    { src: '/examples-13.webp', alt: 'Металлическая ограда с кованым узором' },
    { src: '/examples-16.webp', alt: 'Памятник с цветником и столиком' },
    { src: '/examples-28.webp', alt: 'Облицовка полированным камнем' },
].map((work) => ({
    ...work,
    index: examplesItems.findIndex((item) => item.src === work.src),
}));
const COVER_SIZES = '(max-width: 700px) 90vw, (max-width: 1466px) 45vw, 660px';
const THUMBNAIL_SIZES = '(max-width: 700px) 45vw, (max-width: 1466px) 23vw, 330px';

const Examples = () => (
    <section className={clsx('section-wrapper', s['wrapper'])}>
        <div className={clsx('content-wrapper', 'content')}>
            <div className={s['heading']}>
                <h2>Наши работы</h2>
                <button
                    className={s['show-all']}
                    onClick={() => openImageGallery(examplesItems, 0)}
                    type={'button'}
                >
                    <svg
                        aria-hidden={true}
                        fill={'none'}
                        height={18}
                        stroke={'currentColor'}
                        strokeLinejoin={'round'}
                        strokeWidth={1.6}
                        viewBox={'0 0 20 20'}
                        width={18}
                    >
                        <path d={'M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z'} />
                    </svg>
                    Смотреть все фото
                </button>
            </div>
            <ul className={s['items']}>
                {featuredWorks.map(({ index, src, alt }, position) => {
                    if (index < 0) return null;

                    return (
                        <li key={src}>
                            <button
                                className={s['preview']}
                                onClick={() => openImageGallery(examplesItems, index)}
                                type={'button'}
                            >
                                <ImageWithSkeleton
                                    alt={alt}
                                    className={s['image']}
                                    height={600}
                                    sizes={position === 0 ? COVER_SIZES : THUMBNAIL_SIZES}
                                    src={src}
                                    width={800}
                                    wrapperClassName={s['image-wrapper']}
                                />
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    </section>
);

export default Examples;
