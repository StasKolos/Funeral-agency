import type { Metadata } from 'next';

import ContactsPage from '@/b-pages/contactsPage/contactsPage';
import JsonLd from '@/d-shared/seo/jsonLd';
import { createPageJsonLd, createPageMetadata, SITE_ROUTES } from '@/d-shared/seo/siteConfig';

const route = SITE_ROUTES.contacts;

export const metadata: Metadata = createPageMetadata(route);

const Page = () => (
    <>
        <JsonLd data={createPageJsonLd(route)} />
        <ContactsPage />
    </>
);

export default Page;
