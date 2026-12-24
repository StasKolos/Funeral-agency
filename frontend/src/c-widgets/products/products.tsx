'use client';

import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import type { PaginatedResponse, Product, ProductCategory } from '@/d-shared/api/types';

import { getProducts, getProductsQueryKey } from '@/d-shared/api/products';
import { useCart } from '@/d-shared/cart/cartContext';
import { getProductCategoryPath, PRODUCTS_PAGE_SIZE } from '@/d-shared/products/productRoutes';
import { openImageGallery } from '@/d-shared/utils/openImageGallery';

import ProductCard, { type ProductGalleryItem } from './productCard/productCard';
import s from './products.module.scss';
import ProductSkeletonCard from './productSkeletonCard';

const COFFIN_CATEGORY_CODE = 'COFFIN';
const skeletonItems = Array.from({ length: PRODUCTS_PAGE_SIZE }, (_, index) => index);

export type ProductsProps = {
    category: ProductCategory;
    initialProductsResponse?: PaginatedResponse<Product> | undefined;
};

const getPaginationItems = (currentPage: number, totalPages: number) => {
    const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);

    return Array.from(pages)
        .filter((page) => page >= 1 && page <= totalPages)
        .sort((firstPage, secondPage) => firstPage - secondPage);
};

const PageArrow = ({ back, double }: { back?: boolean; double?: boolean }) => (
    <svg
        aria-hidden={true}
        fill={'none'}
        height={18}
        stroke={'currentColor'}
        strokeLinecap={'round'}
        strokeLinejoin={'round'}
        strokeWidth={1.75}
        viewBox={'0 0 24 24'}
        width={18}
    >
        <path
            d={double ? 'M5 6l6 6-6 6M13 6l6 6-6 6' : 'M9 6l6 6-6 6'}
            transform={back ? 'rotate(180 12 12)' : undefined}
        />
    </svg>
);

const Products = ({ category, initialProductsResponse }: ProductsProps) => {
    const router = useRouter();
    const { addItem } = useCart();
    const [currentPage, setCurrentPage] = useState(1);
    const params = {
        category: category.code,
        page: currentPage,
        size: PRODUCTS_PAGE_SIZE,
    };

    const {
        data: productsResponse,
        isError,
        isLoading,
    } = useQuery({
        queryKey: getProductsQueryKey(params),
        queryFn: () => getProducts(params),
        ...(currentPage === 1 && initialProductsResponse
            ? { initialData: initialProductsResponse }
            : {}),
    });

    const productItems = useMemo<ProductGalleryItem[]>(
        () =>
            (productsResponse?.items ?? []).map((product) => ({
                alt: product.name,
                header: product.name,
                id: product.id,
                price: product.price,
                src: product.imageUrl,
            })),
        [productsResponse?.items],
    );
    const totalPages = productsResponse?.totalPages ?? 0;
    const isCoffinItems = category.code === COFFIN_CATEGORY_CODE;

    useEffect(() => {
        if (!isError) return;

        toast.error('Не удалось загрузить товары', {
            toastId: 'products-error',
        });
    }, [isError]);

    const handleOpenImageGallery = (index: number) => {
        openImageGallery(productItems, index);
    };

    const handleAddToCart = (productId: number) => {
        addItem(productId);
        toast.success('Товар добавлен в корзину', {
            toastId: `product-added-to-cart-${productId}`,
        });
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        router.push(`${getProductCategoryPath(category.code)}#Products`, {
            scroll: false,
        });
        document.getElementById('Products')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <section
            className={clsx('section-wrapper', s['wrapper'])}
            id={'Products'}
        >
            <div className={clsx('content-wrapper', 'content')}>
                <div className={'header'}>
                    <p>Самые низкие цены в Хабаровске</p>
                    <h2>{category.name}</h2>
                </div>
                <ul className={clsx(s['items'], isCoffinItems && s['coffin-items'])}>
                    {isLoading
                        ? skeletonItems.map((item) => (
                              <ProductSkeletonCard
                                  isCoffinItems={isCoffinItems}
                                  key={item}
                              />
                          ))
                        : productItems.map((item, index) => (
                              <ProductCard
                                  index={index}
                                  isCoffinItems={isCoffinItems}
                                  item={item}
                                  key={item.id}
                                  onAddToCart={handleAddToCart}
                                  onOpenImageGallery={handleOpenImageGallery}
                              />
                          ))}
                </ul>
                {!isLoading && totalPages > 1 && (
                    <nav
                        aria-label={'Пагинация товаров'}
                        className={s['pagination']}
                    >
                        <button
                            aria-label={'Первая страница'}
                            className={s['pagination-button']}
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(1)}
                            type={'button'}
                        >
                            <PageArrow
                                back
                                double
                            />
                        </button>
                        <button
                            aria-label={'Предыдущая страница'}
                            className={s['pagination-button']}
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(currentPage - 1)}
                            type={'button'}
                        >
                            <PageArrow back />
                        </button>
                        {getPaginationItems(currentPage, totalPages).map((page) => (
                            <button
                                aria-current={currentPage === page ? 'page' : undefined}
                                className={clsx(s['pagination-button'], {
                                    [s['pagination-button-active']]: currentPage === page,
                                })}
                                key={page}
                                onClick={() => handlePageChange(page)}
                                type={'button'}
                            >
                                {page}
                            </button>
                        ))}
                        <button
                            aria-label={'Следующая страница'}
                            className={s['pagination-button']}
                            disabled={currentPage === totalPages}
                            onClick={() => handlePageChange(currentPage + 1)}
                            type={'button'}
                        >
                            <PageArrow />
                        </button>
                        <button
                            aria-label={'Последняя страница'}
                            className={s['pagination-button']}
                            disabled={currentPage === totalPages}
                            onClick={() => handlePageChange(totalPages)}
                            type={'button'}
                        >
                            <PageArrow double />
                        </button>
                    </nav>
                )}
            </div>
        </section>
    );
};

export default Products;
