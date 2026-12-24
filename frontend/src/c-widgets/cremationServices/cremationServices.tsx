import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import CremationComparisonTable from '@/c-widgets/cremationComparisonTable/cremationComparisonTable';
import { agency } from '@/d-shared/config/agency';
import { cremationItems, formatCremationOptionPrice } from '@/d-shared/data/cremationItems';

import s from './cremationServices.module.scss';

const CremationServices = () => {
    return (
        <section
            className={clsx('section-wrapper', s['wrapper'])}
            id={'CremationServices'}
        >
            <div className={clsx('content-wrapper', 'content')}>
                <div className={'header'}>
                    <p>Стоимость организации кремации</p>
                    <h2>Варианты кремации</h2>
                </div>
                <ul className={s['items']}>
                    {cremationItems.map((item) => (
                        <li
                            className={s['item']}
                            id={item.anchor}
                            key={item.anchor}
                        >
                            <div className={s['item-header']}>
                                <h3>{item.name}</h3>
                                <p>{formatCremationOptionPrice(item)}</p>
                            </div>
                            <div className={s['item-content']}>
                                <Image
                                    alt={item.image.alt}
                                    className={s['image']}
                                    height={600}
                                    sizes={
                                        '(max-width: 720px) 90vw, (max-width: 1466px) 29vw, 422px'
                                    }
                                    src={item.image.src}
                                    width={800}
                                />
                                <div className={s['details']}>
                                    <article className={s['detail']}>
                                        <h4>Что входит</h4>
                                        <ul>
                                            {item.details.included.map((includedItem) => (
                                                <li key={includedItem}>{includedItem}</li>
                                            ))}
                                        </ul>
                                    </article>
                                    <article className={s['detail']}>
                                        <h4>Что важно знать</h4>
                                        <ul>
                                            {item.details.useful.map((usefulItem) => (
                                                <li key={usefulItem}>{usefulItem}</li>
                                            ))}
                                        </ul>
                                    </article>
                                </div>
                            </div>
                            <Link
                                className={s['button']}
                                href={agency.phoneLink}
                            >
                                Заказать
                            </Link>
                        </li>
                    ))}
                </ul>
                <CremationComparisonTable />
            </div>
        </section>
    );
};

export default CremationServices;
