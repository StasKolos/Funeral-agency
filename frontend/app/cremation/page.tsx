import type { Metadata } from 'next';

import CremationPage from '@/b-pages/cremationPage/cremationPage';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.cremationService;

export const metadata: Metadata = createPageMetadata(route);

const Page = () => (
    <>
        <JsonLd data={createPageJsonLd(route)} />
        <CremationPage />
    </>
);

export default Page;
