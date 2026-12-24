import type { Metadata } from 'next';

import FuneralPage from '@/b-pages/funeralPage/funeralPage';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.funeralService;

export const metadata: Metadata = createPageMetadata(route);

const Page = () => (
    <>
        <JsonLd data={createPageJsonLd(route)} />
        <FuneralPage />
    </>
);

export default Page;
