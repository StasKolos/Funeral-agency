const ORDER_EMAIL_SUBJECT = 'Новый заказ с сайта «Грань ДВ»';

export type OrderEmailItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

export type OrderEmail = {
    email?: string;
    items: OrderEmailItem[];
    name: string;
    phone: string;
    totalPrice: number;
};

const priceFormatter = new Intl.NumberFormat('ru-RU');

const formatPrice = (price: number) => `${priceFormatter.format(price)} ₽`;

const escapeHtml = (value: string) =>
    value.replace(
        /[&<>"']/g,
        (character) =>
            ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;',
            })[character] ?? character,
    );

const createTextBody = ({ email, items, name, phone, totalPrice }: OrderEmail) => {
    const itemLines = items.map((item, index) =>
        [
            `${index + 1}. ${item.name} (ID ${item.id}) —`,
            `${formatPrice(item.price)} × ${item.quantity} =`,
            formatPrice(item.price * item.quantity),
        ].join(' '),
    );

    return [
        ORDER_EMAIL_SUBJECT,
        '',
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Почта: ${email ?? 'не указана'}`,
        '',
        'Товары:',
        ...itemLines,
        '',
        `Итого: ${formatPrice(totalPrice)}`,
    ].join('\n');
};

const createHtmlBody = ({ email, items, name, phone, totalPrice }: OrderEmail) => {
    const itemRows = items
        .map(
            (item) => `
                <tr>
                    <td style="padding:8px;border:1px solid #cccccc">${escapeHtml(item.name)}</td>
                    <td style="padding:8px;border:1px solid #cccccc">${item.id}</td>
                    <td style="padding:8px;border:1px solid #cccccc">${formatPrice(item.price)}</td>
                    <td style="padding:8px;border:1px solid #cccccc">${item.quantity}</td>
                    <td style="padding:8px;border:1px solid #cccccc">
                        ${formatPrice(item.price * item.quantity)}
                    </td>
                </tr>
            `,
        )
        .join('');

    return `
        <h1 style="font-size:22px">${ORDER_EMAIL_SUBJECT}</h1>
        <p><strong>Имя:</strong> ${escapeHtml(name)}</p>
        <p><strong>Телефон:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Почта:</strong> ${escapeHtml(email ?? 'не указана')}</p>
        <table style="border-collapse:collapse;width:100%">
            <thead>
                <tr>
                    <th style="padding:8px;border:1px solid #cccccc;text-align:left">Товар</th>
                    <th style="padding:8px;border:1px solid #cccccc;text-align:left">ID</th>
                    <th style="padding:8px;border:1px solid #cccccc;text-align:left">Цена</th>
                    <th style="padding:8px;border:1px solid #cccccc;text-align:left">Количество</th>
                    <th style="padding:8px;border:1px solid #cccccc;text-align:left">Сумма</th>
                </tr>
            </thead>
            <tbody>${itemRows}</tbody>
        </table>
        <p style="font-size:18px"><strong>Итого: ${formatPrice(totalPrice)}</strong></p>
    `;
};

export const createOrderEmail = (order: OrderEmail) => ({
    html: createHtmlBody(order),
    subject: ORDER_EMAIL_SUBJECT,
    text: createTextBody(order),
});
