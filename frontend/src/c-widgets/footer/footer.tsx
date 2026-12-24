import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { agency } from '@/d-shared/config/agency';

import s from './footer.module.scss';
import OfficeMap from './officeMap';

const Footer = () => (
    <footer
        className={clsx('section-wrapper', s['footer-wrapper'])}
        id={'Footer'}
    >
        <div className={clsx(s['footer'], 'content-wrapper')}>
            <nav
                aria-label={'Навигация в подвале'}
                className={s['navigation']}
            >
                <Image
                    alt={agency.name}
                    height={78}
                    src={'/mobile-logo.svg'}
                    width={108}
                />
                <ul>
                    <li>
                        <Link href={'/'}>Главная</Link>
                    </li>
                    <li>
                        <Link href={'/#Services'}>Услуги</Link>
                    </li>
                    <li>
                        <Link href={'/products#Products'}>Товары</Link>
                    </li>
                    <li>
                        <Link href={'/contacts#ContactUs'}>Контакты</Link>
                    </li>
                    <li>
                        <Link href={'/about#AboutUs'}>О нас</Link>
                    </li>
                </ul>
            </nav>
            <ul className={s['contacts']}>
                <li>
                    <Image
                        alt={'Иконка телефона'}
                        height={24}
                        src={'/phone-icon.svg'}
                        width={24}
                    />
                    <Link
                        aria-label={`Позвонить, ${agency.phoneLabel}`}
                        href={agency.phoneLink}
                    >
                        {agency.phoneLabel}
                    </Link>
                </li>
                <li>
                    <Image
                        alt={'Иконка WhatsApp'}
                        height={24}
                        src={'/whatsapp-icon.svg'}
                        width={24}
                    />
                    <Link
                        aria-label={`WhatsApp, ${agency.phoneLabel}`}
                        href={agency.whatsappChat}
                    >
                        {agency.phoneLabel}
                    </Link>
                </li>
                <li>
                    <Image
                        alt={'Иконка Telegram'}
                        height={24}
                        src={'/telegram-icon.svg'}
                        width={24}
                    />
                    <Link href={agency.telegram}>@{agency.telegramUser}</Link>
                </li>
                <li>
                    <Image
                        alt={'Иконка Email'}
                        height={24}
                        src={'/email-icon.svg'}
                        width={24}
                    />
                    <Link href={`mailto:${agency.email}`}>{agency.email}</Link>
                </li>
                <li>
                    <Image
                        alt={'Иконка Локации'}
                        height={24}
                        src={'/location-icon.svg'}
                        width={24}
                    />
                    <Link
                        href={agency.twoGis}
                        rel={'noopener noreferrer'}
                        target={'_blank'}
                    >
                        {agency.address.short}
                    </Link>
                </li>
            </ul>
            <div className={s['map-wrapper']}>
                <OfficeMap />
                <Link
                    className={s['map-link']}
                    href={agency.twoGis}
                    rel={'noopener noreferrer'}
                    target={'_blank'}
                >
                    Открыть в 2ГИС
                </Link>
            </div>
        </div>
    </footer>
);

export default Footer;
