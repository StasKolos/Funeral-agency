import type { Metadata } from 'next';

import ProductsPage from '@/b-pages/productsPage/productsPage';
import { getCategories } from '@/d-shared/api/categories';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.products;

export const metadata: Metadata = createPageMetadata(route);

export const dynamic = 'force-dynamic';

const Page = async () => {
    const initialCategories = await getCategories().catch(() => []);

    return (
        <>
            <JsonLd data={createPageJsonLd(route)} />
            <ProductsPage initialCategories={initialCategories} />
        </>
    );
};

export default Page;
