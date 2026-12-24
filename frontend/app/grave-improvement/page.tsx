import type { Metadata } from 'next';

import GraveImprovementPage from '@/b-pages/graveImprovementPage/graveImprovementPage';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.graveImprovementService;

export const metadata: Metadata = createPageMetadata(route);

const Page = () => (
    <>
        <JsonLd data={createPageJsonLd(route)} />
        <GraveImprovementPage />
    </>
);

export default Page;
