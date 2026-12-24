import type { Metadata } from 'next';

import AboutPage from '@/b-pages/aboutPage/aboutPage';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.about;

export const metadata: Metadata = createPageMetadata(route);

const Page = () => (
    <>
        <JsonLd data={createPageJsonLd(route)} />
        <AboutPage />
    </>
);

export default Page;
