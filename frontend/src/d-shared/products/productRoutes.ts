import type { ProductCategory } from '@/d-shared/api/types';

import { pages } from '@/d-shared/config/navigation';

export const PRODUCTS_PAGE_SIZE = 30;

const PRODUCT_CATEGORY_CODE_ALIASES: Record<string, string> = {
    HORIZONTAL_MONUMENT: 'MONUMENT',
    VERTICAL_MONUMENT: 'MONUMENT',
};

export const getCanonicalProductCategoryCode = (categoryCode: string) => {
    const normalizedCode = categoryCode.toUpperCase().replaceAll('-', '_');

    return PRODUCT_CATEGORY_CODE_ALIASES[normalizedCode] ?? normalizedCode;
};

export const getProductCategorySlug = (categoryCode: string) =>
    getCanonicalProductCategoryCode(categoryCode).toLowerCase().replace(/_/g, '-');

export const getProductCategoryPath = (categoryCode: string) =>
    `${pages.products.path}/${encodeURIComponent(getProductCategorySlug(categoryCode))}`;

export const getProductCategoryLink = (category: ProductCategory) => ({
    name: category.name,
    path: getProductCategoryPath(category.code),
});

export const findProductCategoryBySlug = (categories: ProductCategory[], slug: string) => {
    const normalizedSlug = getProductCategorySlug(slug);

    return categories.find((category) => getProductCategorySlug(category.code) === normalizedSlug);
};
