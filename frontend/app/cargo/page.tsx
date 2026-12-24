import type { Metadata } from 'next';

import CargoPage from '@/b-pages/cargoPage/cargoPage';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.cargoService;

export const metadata: Metadata = createPageMetadata(route);

const Page = () => (
    <>
        <JsonLd data={createPageJsonLd(route)} />
        <CargoPage />
    </>
);

export default Page;
