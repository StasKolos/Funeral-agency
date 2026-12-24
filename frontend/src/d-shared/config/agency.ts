const phoneLabel = '+7 962 587-32-38';
const phone = phoneLabel.replace(/[ -]/g, '');
const whatsapp = `https://wa.me/${phone.slice(1)}`;
const telegramUser = 'ritual_uslugi_khv';
const street = 'Карла Маркса';
const building = '176';

export const agency = {
    name: 'Грань ДВ',
    phone,
    phoneLabel,
    phoneInText: phoneLabel.replace(/ (\d{3}) /, ' ($1) '),
    phoneLink: `tel:${phone}`,
    email: 'z-l00@bk.ru',
    telegramUser,
    telegram: `https://t.me/${telegramUser}`,
    whatsapp,
    whatsappChat: `${whatsapp}?text=Здравствуйте%2C`,
    address: {
        city: 'Хабаровск',
        region: 'Хабаровский край',
        country: 'RU',
        street: `улица ${street}, дом ${building}`,
        short: `${street}, ${building}`,
        latitude: 48.502546,
        longitude: 135.137629,
    },
    twoGis: 'https://2gis.ru/khabarovsk/firm/70000001101924571',
    yandexMaps: 'https://yandex.ru/maps/org/gran_dv/245556292587/',
} as const;
