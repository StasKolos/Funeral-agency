import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class StorageService {
    private readonly publicBaseUrl: string;

    constructor(configService: ConfigService) {
        this.publicBaseUrl = configService
            .getOrThrow<string>('S3_PUBLIC_BASE_URL')
            .replace(/\/$/, '');
    }

    getPublicUrl(key: string) {
        return `${this.publicBaseUrl}/${key}`;
    }
}
