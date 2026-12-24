import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

import { createOrderEmail, type OrderEmail } from './order-email';

const DEFAULT_SMTP_PORT = 465;

@Injectable()
export class OrderMailerService {
    private readonly from: string | undefined;
    private readonly logger = new Logger(OrderMailerService.name);
    private readonly recipient: string | undefined;
    private readonly transporter: ReturnType<typeof nodemailer.createTransport> | undefined;

    constructor(configService: ConfigService) {
        const host = configService.get<string>('SMTP_HOST')?.trim();
        const user = configService.get<string>('SMTP_USER')?.trim();
        const password = configService.get<string>('SMTP_PASSWORD');
        const recipient = configService.get<string>('ORDER_RECIPIENT_EMAIL')?.trim();
        const configuredPort = Number(configService.get<string>('SMTP_PORT'));
        const port =
            Number.isSafeInteger(configuredPort) && configuredPort > 0
                ? configuredPort
                : DEFAULT_SMTP_PORT;
        const secureSetting = configService.get<string>('SMTP_SECURE')?.trim().toLowerCase();
        const secure =
            secureSetting === 'true' || (secureSetting !== 'false' && port === DEFAULT_SMTP_PORT);

        this.from = configService.get<string>('MAIL_FROM')?.trim() || user;
        this.recipient = recipient;

        if (!host || !user || !password || !this.from || !recipient) {
            this.logger.warn(
                [
                    'Email delivery is not configured.',
                    'Set SMTP_HOST, SMTP_USER, SMTP_PASSWORD and ORDER_RECIPIENT_EMAIL.',
                ].join(' '),
            );
            return;
        }

        this.transporter = nodemailer.createTransport({
            auth: {
                pass: password,
                user,
            },
            host,
            port,
            secure,
        });
    }

    async sendOrder(order: OrderEmail) {
        if (!this.transporter || !this.from || !this.recipient) {
            throw new ServiceUnavailableException(
                'Отправка заказов временно недоступна. Позвоните нам по номеру +7 (962) 587-32-38',
            );
        }

        try {
            await this.transporter.sendMail({
                from: this.from,
                ...createOrderEmail(order),
                replyTo: order.email,
                to: this.recipient,
            });
        } catch (error) {
            this.logger.error(
                'Failed to send order email',
                error instanceof Error ? error.stack : String(error),
            );

            throw new ServiceUnavailableException(
                [
                    'Не удалось отправить заказ.',
                    'Попробуйте ещё раз или позвоните нам по номеру +7 (962) 587-32-38',
                ].join(' '),
            );
        }
    }
}
