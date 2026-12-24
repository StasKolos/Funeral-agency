import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import GraveImprovementPriceTable from '@/c-widgets/graveImprovementPriceTable/graveImprovementPriceTable';
import { agency } from '@/d-shared/config/agency';
import { graveImprovementItems } from '@/d-shared/data/graveImprovementItems';
import { formatPrice } from '@/d-shared/utils/formatPrice';

import s from './graveImprovementServices.module.scss';

const GraveImprovementServices = () => {
    return (
        <section
            className={clsx('section-wrapper', s['wrapper'])}
            id={'GraveImprovementServices'}
        >
            <div className={clsx('content-wrapper', 'content')}>
                <div className={'header'}>
                    <p>Стоимость работ после бесплатного замера</p>
                    <h2>Благоустройство мест захоронений</h2>
                </div>
                <ul className={s['items']}>
                    {graveImprovementItems.map((item) => (
                        <li
                            className={s['item']}
                            id={item.anchor}
                            key={item.anchor}
                        >
                            <div className={s['item-header']}>
                                <h3>{item.name}</h3>
                                <p>{`От ${formatPrice(item.price)} ₽`}</p>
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
                                        <h4>Какие работы выполняем</h4>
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
                <GraveImprovementPriceTable />
            </div>
        </section>
    );
};

export default GraveImprovementServices;
