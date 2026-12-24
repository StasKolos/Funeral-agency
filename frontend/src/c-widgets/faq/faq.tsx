import clsx from 'clsx';

import { faqItems, type FaqItem } from '@/d-shared/data/faqItems';
import JsonLd from '@/d-shared/seo/jsonLd';

import s from './faq.module.scss';
import FaqList from './faqList';

type FaqProps = {
    items?: FaqItem[];
    surface?: boolean;
};

const Faq = ({ items = faqItems, surface = false }: FaqProps) => {
    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
            },
        })),
    };

    return (
        <section
            aria-labelledby={'faq-title'}
            className={clsx('section-wrapper', s['wrapper'], surface && s['surface'])}
        >
            <JsonLd data={faqJsonLd} />
            <div className={clsx('content-wrapper', 'content')}>
                <div className={'header'}>
                    <p>Собрали главное, что обычно уточняют перед обращением</p>
                    <h2 id={'faq-title'}>Ответы на ваши вопросы</h2>
                </div>
                <FaqList items={items} />
            </div>
        </section>
    );
};

export default Faq;
