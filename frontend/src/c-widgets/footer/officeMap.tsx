'use client';

import { useEffect, useRef, useState } from 'react';

import { agency } from '@/d-shared/config/agency';

import s from './footer.module.scss';

const RESIZE_DELAY_MS = 250;
const OFFICE_MAP_FRAME_SRC =
    'https://www.openstreetmap.org/export/embed.html?' +
    new URLSearchParams({
        bbox: '135.135879,48.501446,135.139379,48.503646',
        layer: 'mapnik',
        marker: `${agency.address.latitude},${agency.address.longitude}`,
    });

const OfficeMap = () => {
    const frame = useRef<HTMLIFrameElement>(null);
    const [revision, setRevision] = useState(0);

    useEffect(() => {
        const element = frame.current;
        if (!element) return;

        // OpenStreetMap иногда сохраняет размеры первого кадра после поворота экрана.
        const { clientWidth, clientHeight } = element;
        let timer: ReturnType<typeof setTimeout>;
        const observer = new ResizeObserver(() => {
            clearTimeout(timer);
            if (clientWidth === element.clientWidth && clientHeight === element.clientHeight) {
                return;
            }
            timer = setTimeout(() => setRevision((value) => value + 1), RESIZE_DELAY_MS);
        });
        observer.observe(element);

        return () => {
            clearTimeout(timer);
            observer.disconnect();
        };
    }, [revision]);

    return (
        <iframe
            allowFullScreen
            className={s['map']}
            key={revision}
            loading={'lazy'}
            ref={frame}
            referrerPolicy={'no-referrer-when-downgrade'}
            src={OFFICE_MAP_FRAME_SRC}
            title={'Карта с адресом Грань ДВ'}
        />
    );
};

export default OfficeMap;
