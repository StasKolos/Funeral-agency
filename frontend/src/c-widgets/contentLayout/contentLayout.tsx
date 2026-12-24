import type { PropsWithChildren } from 'react';

import Footer from '../footer/footer';
import Header from '../header/header';

const ContentLayout = ({ children }: PropsWithChildren) => (
    <>
        <a
            className={'skip-link'}
            href={'#main-content'}
        >
            К содержанию
        </a>
        <Header />
        <main id={'main-content'}>{children}</main>
        <Footer />
    </>
);

export default ContentLayout;
