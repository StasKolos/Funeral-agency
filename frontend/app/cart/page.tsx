import type { Metadata } from 'next';

import CartPage from '@/b-pages/cartPage/cartPage';
import { pages } from '@/d-shared/config/navigation';
import { createPageMetadata } from '@/d-shared/seo/siteConfig';

export const metadata: Metadata = {
    ...createPageMetadata({
        ...pages.cart,
        title: pages.cart.name,
        description: 'Выбранные ритуальные товары и принадлежности.',
    }),
    robots: {
        index: false,
        follow: false,
        nocache: true,
    },
};

const Page = () => <CartPage />;

export default Page;
