import clsx from 'clsx';
import Image from 'next/image';

import { advantagesItems } from '@/d-shared/data/advantagesItems';

import s from './advantages.module.scss';

const Advantages = () => {
    return (
        <section className={clsx('section-wrapper', s['wrapper'])}>
            <div className={clsx('content-wrapper', 'content')}>
                <h2 className={s['title']}>Почему выбирают именно нас</h2>
                <ul className={s['items']}>
                    {advantagesItems.map((item) => (
                        <li
                            className={s['item']}
                            key={item.header}
                        >
                            <Image
                                alt={''}
                                height={60}
                                src={item.icon}
                                width={60}
                            />
                            <div>
                                <h3>{item.header}</h3>
                                <p>{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Advantages;
