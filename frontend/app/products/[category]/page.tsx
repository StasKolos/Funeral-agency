import type { Metadata } from 'next';

import { notFound, redirect } from 'next/navigation';
import { cache } from 'react';

import type { ProductCategory } from '@/d-shared/api/types';
import type { SiteRoute } from '@/d-shared/seo/siteConfig';

import ProductCategoryPage from '@/b-pages/productCategoryPage/productCategoryPage';
import { getCategories } from '@/d-shared/api/categories';
import { getProducts } from '@/d-shared/api/products';
import {
    createProductCategoryDescription,
    createProductCategoryTitle,
} from '@/d-shared/products/productCategorySeo';
import {
    findProductCategoryBySlug,
    getProductCategoryLink,
    getProductCategoryPath,
    getProductCategorySlug,
    PRODUCTS_PAGE_SIZE,
} from '@/d-shared/products/productRoutes';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata } from '@/d-shared/seo/siteConfig';

type ProductCategoryRouteProps = {
    params: Promise<{
        category: string;
    }>;
};

const createProductCategoryRoute = (category: ProductCategory): SiteRoute => ({
    ...getProductCategoryLink(category),
    title: createProductCategoryTitle(category),
    description: createProductCategoryDescription(category),
});

const getCategory = cache(async (slug: string) => {
    const categories = await getCategories();
    const category = findProductCategoryBySlug(categories, slug);

    if (!category) notFound();

    return category;
});

export const dynamic = 'force-dynamic';

export const generateMetadata = async ({
    params,
}: ProductCategoryRouteProps): Promise<Metadata> => {
    const { category: categorySlug } = await params;
    const category = await getCategory(categorySlug);

    return createPageMetadata(createProductCategoryRoute(category));
};

const Page = async ({ params }: ProductCategoryRouteProps) => {
    const { category: categorySlug } = await params;
    const category = await getCategory(categorySlug);

    if (categorySlug !== getProductCategorySlug(category.code)) {
        redirect(getProductCategoryPath(category.code));
    }

    const initialProductsResponse = await getProducts({
        category: category.code,
        page: 1,
        size: PRODUCTS_PAGE_SIZE,
    }).catch(() => undefined);

    return (
        <>
            <JsonLd data={createPageJsonLd(createProductCategoryRoute(category))} />
            <ProductCategoryPage
                category={category}
                initialProductsResponse={initialProductsResponse}
            />
        </>
    );
};

export default Page;
