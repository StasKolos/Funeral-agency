'use client';

import clsx from 'clsx';
import { useState } from 'react';

import type { FaqItem } from '@/d-shared/data/faqItems';

import s from './faq.module.scss';

const FaqList = ({ items }: { items: FaqItem[] }) => {
    const [openedIndex, setOpenedIndex] = useState<number | null>(null);

    return (
        <ul className={s['items']}>
            {items.map((item, index) => {
                const isOpened = openedIndex === index;
                const answerId = `faq-answer-${index}`;
                const questionId = `faq-question-${index}`;

                return (
                    <li
                        className={clsx(s['item'], {
                            [s['item--opened']]: isOpened,
                        })}
                        key={item.question}
                    >
                        <button
                            aria-controls={answerId}
                            aria-expanded={isOpened}
                            className={s['question']}
                            id={questionId}
                            onClick={() => setOpenedIndex(isOpened ? null : index)}
                            type={'button'}
                        >
                            <span>{item.question}</span>
                            <span
                                aria-hidden={true}
                                className={s['icon']}
                            />
                        </button>
                        <p
                            aria-labelledby={questionId}
                            className={s['answer']}
                            hidden={!isOpened}
                            id={answerId}
                        >
                            {item.answer}
                        </p>
                    </li>
                );
            })}
        </ul>
    );
};

export default FaqList;
