import { z } from 'zod';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[\d\s()+-]+$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_NAME_LENGTH = 100;
const MAX_PHONE_DIGITS = 15;
const MAX_PHONE_LENGTH = 40;
const MIN_PHONE_DIGITS = 7;

export const orderFormSchema = z.object({
    email: z
        .string()
        .trim()
        .max(MAX_EMAIL_LENGTH, 'Электронная почта указана неверно')
        .refine((email) => email.length === 0 || EMAIL_PATTERN.test(email), {
            message: 'Электронная почта указана неверно',
        }),
    name: z
        .string()
        .trim()
        .min(1, 'Введите имя')
        .max(MAX_NAME_LENGTH, `Имя не должно быть длиннее ${MAX_NAME_LENGTH} символов`),
    phone: z
        .string()
        .trim()
        .min(1, 'Введите номер телефона')
        .max(MAX_PHONE_LENGTH, 'Номер телефона указан неверно')
        .refine(
            (phone) => {
                const digitsCount = phone.replace(/\D/g, '').length;

                return (
                    PHONE_PATTERN.test(phone) &&
                    digitsCount >= MIN_PHONE_DIGITS &&
                    digitsCount <= MAX_PHONE_DIGITS
                );
            },
            {
                message: 'Номер телефона указан неверно',
            },
        ),
});

export type OrderFormData = z.infer<typeof orderFormSchema>;
