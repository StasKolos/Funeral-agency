import clsx from 'clsx';
import Link from 'next/link';

import type { PageLink } from '@/d-shared/config/navigation';

import { agency } from '@/d-shared/config/agency';
import Breadcrumbs from '@/d-shared/ui/breadcrumbs/breadcrumbs';
import { inlineText } from '@/d-shared/utils/inlineText';

import s from './main.module.scss';

const DEFAULT_MAIN_DESCRIPTION = inlineText`
    Мы проведём прощание с любовью и уважением, чтобы каждый момент отражал вашу заботу
    о близком человеке. Нас выбирают по рекомендациям, доверяя организацию достойных похорон.
`;

type MainProps = {
    showLandscape?: boolean;
    description?: string | undefined;
    header: string;
    page: PageLink;
};

const Main = ({
    description = DEFAULT_MAIN_DESCRIPTION,
    header,
    page,
    showLandscape = false,
}: MainProps) => (
    <section className={clsx('section-wrapper', s['main'], showLandscape && s['landscape'])}>
        <div className={clsx('content-wrapper', s['main-content'])}>
            <div className={s['info']}>
                <Breadcrumbs page={page} />
                <h1>{header}</h1>
                <p>{description}</p>
            </div>
            <div className={s['contacts']}>
                <div className={s['actions']}>
                    <Link
                        className={s['phone']}
                        href={agency.phoneLink}
                    >
                        {agency.phoneLabel}
                    </Link>
                    <Link href={agency.whatsappChat}>WhatsApp</Link>
                </div>
                <div className={s['details']}>
                    <Link href={agency.telegram}>Telegram</Link>
                    <Link href={`mailto:${agency.email}`}>{agency.email}</Link>
                    <Link
                        href={agency.twoGis}
                        rel={'noopener noreferrer'}
                        target={'_blank'}
                    >
                        {agency.address.short}
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

export default Main;
