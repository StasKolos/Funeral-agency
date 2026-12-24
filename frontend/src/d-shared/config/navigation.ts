export type PageLink = {
    name: string;
    path: string;
};

export const pages = {
    home: { name: 'Главная', path: '/' },
    funeral: { name: 'Похороны', path: '/funeral' },
    cremation: { name: 'Кремация', path: '/cremation' },
    cargo: { name: 'Перевозка умерших', path: '/cargo' },
    graveImprovement: { name: 'Благоустройство захоронений', path: '/grave-improvement' },
    products: { name: 'Товары', path: '/products' },
    contacts: { name: 'Контакты', path: '/contacts' },
    about: { name: 'О нас', path: '/about' },
    cart: { name: 'Корзина', path: '/cart' },
} satisfies Record<string, PageLink>;

export const getBreadcrumbItems = (page: PageLink): PageLink[] => {
    if (page.path === pages.home.path) return [pages.home];
    if (page.path.startsWith(`${pages.products.path}/`)) return [pages.home, pages.products, page];

    return [pages.home, page];
};
