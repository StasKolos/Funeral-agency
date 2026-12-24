import type { Metadata, Viewport } from 'next';

import { SpeedInsights } from '@vercel/speed-insights/next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import Script from 'next/script';
import { PropsWithChildren } from 'react';
import { ToastContainer } from 'react-toastify';

import CartProvider from '@/a-app/providers/cartProvider';
import QueryProvider from '@/a-app/providers/queryProvider';
import ContentLayout from '@/c-widgets/contentLayout/contentLayout';
import JsonLd from '@/d-shared/seo/jsonLd';
import {
    createFuneralHomeJsonLd,
    createRootMetadata,
    createWebSiteJsonLd,
} from '@/d-shared/seo/siteConfig';

import './style.scss';

export const metadata: Metadata = createRootMetadata();
export const viewport: Viewport = {
    colorScheme: 'light',
    themeColor: '#121412',
};

const siteJsonLd = [createWebSiteJsonLd(), createFuneralHomeJsonLd()];
const googleTagId = 'G-CGW3F0KX93';
const googleTagScriptUrl = `https://www.googletagmanager.com/gtag/js?id=${googleTagId}`;
const googleTagCounter = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${googleTagId}');
`;
const yandexMetrikaCounter = `
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {
            if (document.scripts[j].src === r) { return; }
        }
        k=e.createElement(t);
        a=e.getElementsByTagName(t)[0];
        k.async=1;
        k.src=r;
        a.parentNode.insertBefore(k,a);
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=110567319', 'ym');

    ym(110567319, 'init', {
        ssr:true,
        webvisor:true,
        clickmap:true,
        ecommerce:"dataLayer",
        referrer: document.referrer,
        url: location.href,
        accurateTrackBounce:true,
        trackLinks:true
    });
`;

const cormorantGaramond = Cormorant_Garamond({
    variable: '--font-heading',
    weight: 'variable',
    subsets: ['cyrillic', 'latin'],
    display: 'swap',
});

const manrope = Manrope({
    variable: '--font-body',
    weight: 'variable',
    subsets: ['cyrillic', 'latin'],
    display: 'swap',
});

const RootLayout = ({ children }: PropsWithChildren) => (
    <html
        data-scroll-behavior={'smooth'}
        lang={'ru'}
    >
        <body className={`${cormorantGaramond.variable} ${manrope.variable}`}>
            <Script
                dangerouslySetInnerHTML={{ __html: yandexMetrikaCounter }}
                id={'yandex-metrika'}
                strategy={'beforeInteractive'}
                type={'text/javascript'}
            />
            <Script
                async={true}
                id={'google-tag-manager'}
                src={googleTagScriptUrl}
                strategy={'afterInteractive'}
            />
            <Script
                dangerouslySetInnerHTML={{ __html: googleTagCounter }}
                id={'google-tag'}
                strategy={'afterInteractive'}
            />
            <noscript
                dangerouslySetInnerHTML={{
                    __html: `
                        <div>
                            <img src="https://mc.yandex.ru/watch/110567319" style="position:absolute; left:-9999px;" alt="" />
                        </div>
                    `,
                }}
            />
            <JsonLd data={siteJsonLd} />
            <SpeedInsights />
            <ToastContainer
                aria-label={'Уведомления'}
                className={'notifications'}
                closeButton={false}
                draggable={true}
                hideProgressBar={true}
                position={'bottom-right'}
            />
            <QueryProvider>
                <CartProvider>
                    <ContentLayout>{children}</ContentLayout>
                </CartProvider>
            </QueryProvider>
        </body>
    </html>
);

export default RootLayout;
