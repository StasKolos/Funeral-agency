import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { agency } from '@/d-shared/config/agency';

import CartLink from './cartLink/cartLink';
import s from './header.module.scss';
import ServicesDropdown from './servicesDropdown/servicesDropdown';
import Sidebar from './sidebar/sidebar';

const Header = () => (
    <header className={clsx('section-wrapper', s['header-wrapper'])}>
        <div className={clsx(s['header'], 'content-wrapper')}>
            <Link
                aria-label={'Перейти к контактной информации'}
                href={'#Footer'}
            >
                <Image
                    alt={agency.name}
                    className={s['logo']}
                    height={70}
                    loading={'eager'}
                    src={'/mobile-logo.svg'}
                    width={96}
                />
            </Link>
            <nav
                aria-label={'Основная навигация'}
                className={s['navigation']}
            >
                <ul className={s['navigation-list']}>
                    <li className={s['navigation-item']}>
                        <Link href={'/'}>Главная</Link>
                    </li>
                    <li className={s['navigation-item']}>
                        <ServicesDropdown />
                    </li>
                    <li className={s['navigation-item']}>
                        <Link href={'/products#Products'}>Товары</Link>
                    </li>
                    <li className={s['navigation-item']}>
                        <Link href={'/contacts#ContactUs'}>Контакты</Link>
                    </li>
                    <li className={s['navigation-item']}>
                        <Link href={'/about#AboutUs'}>О нас</Link>
                    </li>
                </ul>
            </nav>
            <div className={s['controls']}>
                <Link
                    className={s['contact-wrapper']}
                    href={agency.phoneLink}
                >
                    {agency.phoneLabel}
                    <span>Круглосуточно</span>
                </Link>
                <div className={s['actions']}>
                    <CartLink />
                    <Sidebar />
                </div>
            </div>
        </div>
    </header>
);

export default Header;
