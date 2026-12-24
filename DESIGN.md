---
name: "Грань ДВ"
description: "Светлые страницы с пейзажем Амура, крупными заголовками и заметным номером телефона."
colors:
  pine: "#25483d"
  pine-hover: "#17362d"
  gold: "#e5c58a"
  brass: "#a68b58"
  paper: "#f8f6f0"
  stone: "#edeae2"
  surface: "#fff"
  ink: "#20251f"
  muted: "#565e59"
  coal: "#121412"
  rule: "#d5cdbd"
  error: "#a32b23"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.5rem, 5.25vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  display-mobile:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.125rem, 8.8vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  h1:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.375rem, 5vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.08
  h2:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2rem, 3.7vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.08
  h3:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.65vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.24
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(1rem, 0.875rem + 0.3vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  radius: "6px"
spacing:
  gutter: "clamp(20px, 5vw, 88px)"
  section-space: "clamp(48px, 6vw, 96px)"
  gap: "clamp(24px, 3.2vw, 48px)"
components:
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.radius}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.pine-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.pine}"
    typography: "{typography.button}"
    rounded: "{rounded.radius}"
    padding: "12px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.pine-hover}"
    textColor: "{colors.paper}"
  order-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "14px 16px"
  navigation:
    backgroundColor: "{colors.coal}"
    textColor: "{colors.paper}"
  catalog-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.radius}"
    padding: "clamp(16px, 1.8vw, 24px)"
  landscape:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
---

# Design System: Грань ДВ

## Overview

**Creative North Star: «Амур»**

Светлая страница оставляет место для спокойного чтения. На главной вид на Амур связывает агентство с Хабаровском. Слева от реки человек видит название услуги и номер, по которому можно позвонить в любое время.

Тёмные шапка и подвал обрамляют страницу. Внутри внимание ведут крупные заголовки, фотографии работ и цены рядом с названиями услуг.

**Key Characteristics:**

- Светлый фон и тёмная антиква в крупных заголовках.
- Хвойный цвет для действий и цен.
- Чёрно-золотая эмблема и доступный при прокрутке телефон.

## Colors

### Primary

**Хвоя** (`pine`) выделяет основные кнопки, ссылки, цены и шапки таблиц. При наведении кнопка темнеет до `pine-hover`.

### Secondary

**Золото** (`gold`) выделяет режим работы, счётчик корзины и ссылки при наведении на угольном фоне. **Латунь** (`brass`) обозначает границу подвала и отделяет контакты на внутренних страницах.

### Neutral

**Бумага** (`paper`) служит фоном страницы, **камень** (`stone`) выделяет отзывы на главной и итог заказа. Белый (`surface`) нужен для полей, таблиц и карточек. **Чернила** (`ink`) задают основной текст, `muted` — пояснения, `rule` — разделители, **уголь** (`coal`) — фон шапки и подвала.

Красный (`error`) обозначает ошибки и действия удаления.

## Typography

В `frontend/app/layout.tsx` подключены кириллические начертания Cormorant Garamond и Manrope. При загрузке их заменяют Georgia и Arial соответственно.

### Hierarchy

- **Главная**. Cormorant Garamond 600, заголовок до 17ch, описание до 49ch. При ширине до 800px действует `display-mobile`.
- **Внутренние страницы**. Та же антиква для h1, h2 и названий пакетов. Обычные h3 и названия товаров набраны Manrope 600.
- **Текст и действия**. Manrope 400 в абзацах, 600 на кнопках и в подписях полей. Для телефонов, цен и ячеек данных используем цифры одинаковой ширины (`tabular-nums`).

## Layout

Контент центрируется в пределах 1320px. В `frontend/src/a-app/styles/global.scss` за боковые поля отвечает `--gutter`, за вертикальные отступы секции — `--section-space`, за промежутки внутри — `--gap`.

Внутренний первый экран делит ширину между текстом и контактами в пропорции 1,8 к 1. До 1000px контакты переходят под текст. Каталог занимает четыре колонки, до 1120px — три, до 800px — две, до 530px — одну. Поля заказа выстраиваются в одну колонку до 980px.

## Elevation & Depth

Карточки отделяются от фона тонкими границами. Глубину пейзажа создают дальние берега, рябь и силуэты деревьев в `frontend/public/amur.svg`.

**Shadow Vocabulary**. Для клавиатурного фокуса служит обводка 3px с отступом 3px. Зазор заполняет `0 0 0 3px var(--paper)` при хвойной обводке или `0 0 0 3px var(--coal)` при золотой в шапке и подвале.

## Shapes

Кнопки, поля, карточки, фотографии услуг, карта и рамки таблиц используют общий радиус `--radius`. Услуги разделены линиями в 1px. Фотографии услуг заполняют кадр 4:3, изображения товаров помещаются в отведённую область целиком.

## Components

- **Первый экран**. На главной пейзаж примыкает к правому нижнему краю. При ширине 800px и меньше пейзаж скрыт. Адрес ведёт на карточку агентства в 2ГИС.
- **Преимущества**. Заголовок и содержимое пяти белых карточек центрируются на широком экране. На телефоне иконка стоит слева от текста.
- **Наши работы**. Одно крупное фото и четыре меньших образуют сетку. Кнопка «Смотреть все фото» открывает весь альбом.
- **Каталог**. У списка категорий фон `stone`, у блока «Свяжитесь с нами» — `paper`.
- **Страницы категорий**. Белые карточки товаров расположены на фоне `stone`. У секции «Как оформить заказ» фон `paper`, у секции об изготовлении под заказ — `surface`.
- **Отзывы**. Карточки белые с тонкой границей. На главной и в каталоге `/products` фон блока — `stone`, на остальных страницах — `paper`. Полоса прокрутки имеет скруглённые края и хвойный ползунок.
- **Навигация**. Шапка закреплена сверху, её высота 88px, до 700px — 72px. До 1000px меню сворачивается, телефон и корзина остаются видимыми. В подвале карта переходит под контакты до 960px.
- **Кнопки и ссылки**. Миксины в `_elements.scss` задают кнопкам минимальную высоту 48px. Вторичное действие выделяет хвойная рамка. При наведении обе кнопки получают тёмную заливку, а подчёркивание текстовой ссылки утолщается с 1 до 2px. У недоступной кнопки непрозрачность 0,58.
- **Каталог**. В белой карточке по центру стоят изображение, название, цена и кнопка во всю ширину. Для категории указана минимальная стоимость при её наличии, для товара — цена конкретной модели.
- **Таблицы услуг и цен**. Минимальная ширина таблиц похорон и перевозки — 900px, кремации — 700px, благоустройства захоронений — 800px. При горизонтальной прокрутке внутри рамки первый столбец вместе с его заголовком остаётся слева. При ширине экрана до 1000px включительно видна подсказка о прокрутке.
- **Заказ**. Подпись стоит над полем с промежутком 8px. При `aria-invalid="true"` рамка становится красной, под полем появляется текст ошибки.

## Do's and Don'ts

### Do:

- **Do** Сохраняйте номер телефона в одну строку и проверяйте его доступность при свёрнутом меню.
- **Do** Показывайте цену рядом с услугой и сохраняйте «от» у минимальной стоимости.

### Don't:

- **Don't** Не перекрывайте пейзажем заголовок и контакты на узких экранах.
- **Don't** Не откладывайте показ текста до завершения анимации. При `prefers-reduced-motion: reduce` отключайте плавную прокрутку.
