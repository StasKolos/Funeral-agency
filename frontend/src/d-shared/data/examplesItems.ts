const PHOTO_COUNT = 35;

export const examplesItems = Array.from({ length: PHOTO_COUNT }, (_, index) => ({
    src: `/examples-${index + 1}.webp`,
    alt: `Фото работы ${index + 1}`,
}));
