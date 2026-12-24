import Link from 'next/link';

import { getBreadcrumbItems, type PageLink } from '@/d-shared/config/navigation';

import s from './breadcrumbs.module.scss';

const Breadcrumbs = ({ page }: { page: PageLink }) => {
    const items = getBreadcrumbItems(page);

    if (items.length < 2) return null;

    return (
        <nav
            aria-label={'Хлебные крошки'}
            className={s['breadcrumbs']}
        >
            <ol>
                {items.map(({ name, path }) => (
                    <li key={path}>
                        <Link
                            aria-current={path === page.path ? 'page' : undefined}
                            href={path}
                        >
                            {name}
                        </Link>
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;
