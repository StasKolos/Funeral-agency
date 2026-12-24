import type { Metadata } from 'next';

import { createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

export const metadata: Metadata = createPageMetadata(SITE_ROUTES.home);

export { default } from '@/b-pages/mainPage/mainPage';
