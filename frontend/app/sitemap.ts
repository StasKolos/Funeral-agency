import type { MetadataRoute } from 'next';

import { getCategories } from '@/d-shared/api/categories';
import { getProductCategoryPath } from '@/d-shared/products/productRoutes';
import { getAbsoluteUrl, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

export const dynamic = 'force-dynamic';

const PRIORITY = { home: 1, section: 0.8, category: 0.7 };

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
    const categories = await getCategories().catch(() => []);
    const categoryPaths = new Set(categories.map(({ code }) => getProductCategoryPath(code)));

    return [
        ...Object.values(SITE_ROUTES).map(({ path }) => ({
            url: getAbsoluteUrl(path),
            changeFrequency: 'weekly' as const,
            priority: path === '/' ? PRIORITY.home : PRIORITY.section,
        })),
        ...Array.from(categoryPaths, (path) => ({
            url: getAbsoluteUrl(path),
            changeFrequency: 'weekly' as const,
            priority: PRIORITY.category,
        })),
    ];
};

export default sitemap;
