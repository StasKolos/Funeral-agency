import type { Metadata } from 'next';

import { agency } from '@/d-shared/config/agency';
import { getBreadcrumbItems, type PageLink, pages } from '@/d-shared/config/navigation';
import { SITE_KEYWORDS } from '@/d-shared/seo/siteKeywords';
import { inlineText } from '@/d-shared/utils/inlineText';

const SITE_URL = 'https://грань-дв-хабаровск.рф';
export const SITE_HOST = new URL(SITE_URL).hostname;
export const SITE_LOCALE = 'ru_RU';
export const SITE_OG_IMAGE = '/og-image.png';
export const SITE_OG_IMAGE_HEIGHT = 630;
export const SITE_OG_IMAGE_WIDTH = 1200;

const TITLE_TEMPLATE = `%s | ${agency.name}`;
const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const SITE_DESCRIPTION = inlineText`
    Ритуальные услуги в Хабаровске: организация похорон, кремация, перевозка умерших
    и благоустройство захоронений. Помощь 24/7.
`;

export type SiteRoute = PageLink & {
    description: string;
    offerPrice?: string;
    title: string;
};

const createSectionRoute = (
    page: PageLink,
    title: string,
    description: string,
    offerPrice?: string,
): SiteRoute => ({
    ...page,
    title,
    description,
    ...(offerPrice ? { offerPrice } : {}),
});

export const SITE_ROUTES = {
    home: {
        ...pages.home,
        title: 'Ритуальные услуги и ритуальное агентство в Хабаровске | Грань ДВ',
        description: SITE_DESCRIPTION,
    },
    funeralService: createSectionRoute(
        pages.funeral,
        'Организация похорон в Хабаровске',
        inlineText`
            Организация похорон в Хабаровске от 21 000 ₽: перевозка в морг, оформление
            документов, гроб, катафалк, бригада и захоронение. Помощь семье 24/7.
        `,
        '21000',
    ),
    cremationService: createSectionRoute(
        pages.cremation,
        'Кремация тела человека: цена в Хабаровске',
        inlineText`
            Кремация тела человека в Хабаровске: платная кремация от 19 000 ₽
            и бесплатный вариант. Документы, гроб, урна, транспорт и помощь семье.
        `,
        '19000',
    ),
    cargoService: createSectionRoute(
        pages.cargo,
        'Перевозка тела умершего в Хабаровске',
        inlineText`
            Перевозка умершего в Хабаровске от 1 200 ₽. Доставка в морг, авиа-
            и железнодорожная перевозка в другие регионы. Документы и организация 24/7.
        `,
        '1200',
    ),
    graveImprovementService: createSectionRoute(
        pages.graveImprovement,
        'Благоустройство могил и установка памятника в Хабаровске',
        inlineText`
            Благоустройство могил в Хабаровске от 3 000 ₽: уборка, замеры,
            установка памятника, плитка, ограды, столы и лавки. Бесплатный выезд.
        `,
        '3000',
    ),
    products: createSectionRoute(
        pages.products,
        'Ритуальные товары и принадлежности в Хабаровске',
        inlineText`
            Ритуальные товары и принадлежности в Хабаровске:
            гробы, венки, кресты, памятники, корзины, вазы и товары для могил.
        `,
    ),
    contacts: createSectionRoute(
        pages.contacts,
        'Контакты ритуального агентства в Хабаровске',
        inlineText`
            «${agency.name}» в Хабаровске, ул. ${agency.address.short}. Схема проезда,
            WhatsApp и Telegram. Круглосуточная помощь по телефону ${agency.phoneLabel}.
        `,
    ),
    about: createSectionRoute(
        pages.about,
        'О ритуальном агентстве в Хабаровске',
        inlineText`
            «Грань ДВ» — ритуальное агентство в Хабаровске: организация похорон,
            кремация, перевозка умерших и поддержка семьи на каждом этапе.
        `,
    ),
} satisfies Record<string, SiteRoute>;

export const getAbsoluteUrl = (path = '/') => new URL(path, SITE_URL).toString();

const createBreadcrumbJsonLd = (route: SiteRoute) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: getBreadcrumbItems(route).map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: getAbsoluteUrl(item.path),
    })),
});

const createServiceJsonLd = (route: SiteRoute) => {
    if (!route.offerPrice) return null;

    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${getAbsoluteUrl(route.path)}#service`,
        name: route.title,
        description: route.description,
        provider: { '@id': `${getAbsoluteUrl()}#funeral-home` },
        areaServed: { '@type': 'City', name: agency.address.city },
        offers: {
            '@type': 'Offer',
            price: route.offerPrice,
            priceCurrency: 'RUB',
            url: getAbsoluteUrl(route.path),
            availability: 'https://schema.org/InStock',
        },
    };
};

export const createPageJsonLd = (route: SiteRoute) =>
    [createBreadcrumbJsonLd(route), createServiceJsonLd(route)].filter(Boolean);

export const createPageMetadata = ({ description, path, title }: SiteRoute): Metadata => {
    const url = getAbsoluteUrl(path);
    const image = {
        url: getAbsoluteUrl(SITE_OG_IMAGE),
        alt: `${agency.name} — ритуальные услуги в Хабаровске`,
    };

    return {
        title,
        description,
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-image-preview': 'large',
                'max-snippet': -1,
                'max-video-preview': -1,
            },
        },
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description,
            url,
            siteName: agency.name,
            locale: SITE_LOCALE,
            type: 'website',
            images: [
                {
                    ...image,
                    width: SITE_OG_IMAGE_WIDTH,
                    height: SITE_OG_IMAGE_HEIGHT,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
        },
    };
};

export const createRootMetadata = (): Metadata => ({
    metadataBase: new URL(SITE_URL),
    title: {
        default: agency.name,
        template: TITLE_TEMPLATE,
    },
    applicationName: agency.name,
    authors: [{ name: agency.name, url: getAbsoluteUrl() }],
    creator: agency.name,
    publisher: agency.name,
    category: 'Ритуальные услуги',
    keywords: SITE_KEYWORDS,
});

export const createWebSiteJsonLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${getAbsoluteUrl()}#website`,
    name: agency.name,
    url: getAbsoluteUrl(),
    description: SITE_DESCRIPTION,
    inLanguage: 'ru-RU',
});

export const createFuneralHomeJsonLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'FuneralHome',
    '@id': `${getAbsoluteUrl()}#funeral-home`,
    name: agency.name,
    url: getAbsoluteUrl(),
    image: getAbsoluteUrl(SITE_OG_IMAGE),
    logo: getAbsoluteUrl('/mobile-logo.svg'),
    telephone: agency.phone,
    email: agency.email,
    description: SITE_DESCRIPTION,
    address: {
        '@type': 'PostalAddress',
        streetAddress: agency.address.street,
        addressLocality: agency.address.city,
        addressRegion: agency.address.region,
        addressCountry: agency.address.country,
    },
    geo: {
        '@type': 'GeoCoordinates',
        latitude: agency.address.latitude,
        longitude: agency.address.longitude,
    },
    areaServed: { '@type': 'City', name: agency.address.city },
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: WEEK_DAYS,
            opens: '00:00',
            closes: '23:59',
        },
    ],
    contactPoint: [
        {
            '@type': 'ContactPoint',
            telephone: agency.phone,
            contactType: 'customer service',
            areaServed: agency.address.country,
            availableLanguage: ['Russian'],
        },
    ],
    sameAs: [agency.twoGis, agency.yandexMaps, agency.telegram, agency.whatsapp],
});
