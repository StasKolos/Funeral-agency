import clsx from 'clsx';

import { stepsItems } from '@/d-shared/data/stepsItems';

import s from './steps.module.scss';

const Steps = () => {
    return (
        <section className={clsx('section-wrapper', s['wrapper'])}>
            <div className={clsx('content-wrapper', 'content')}>
                <div className={'header'}>
                    <p>Если умер близкий человек</p>
                    <h2>Важные шаги, которые помогут вам сейчас</h2>
                </div>
                <ul className={s['items']}>
                    {stepsItems.map((item, index) => (
                        <li
                            className={s['item']}
                            key={item.title}
                        >
                            <span className={s['step-number']}>{index + 1}</span>
                            <div className={s['item-header']}>
                                <h3>{item.title}</h3>
                            </div>
                            <p>{item.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Steps;
