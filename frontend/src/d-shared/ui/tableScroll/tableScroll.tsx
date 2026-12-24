'use client';

import { type ReactNode, useEffect, useRef } from 'react';

import s from './tableScroll.module.scss';

type TableScrollProps = {
    children: ReactNode;
    descriptionId?: string;
    titleId: string;
};

const TableScroll = ({ children, descriptionId, titleId }: TableScrollProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollbarRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const scrollbar = scrollbarRef.current;
        if (!container || !scrollbar) return;

        const syncPosition = () => {
            const distance = container.scrollWidth - container.clientWidth;
            scrollbar.valueAsNumber = distance > 0 ? (container.scrollLeft / distance) * 100 : 0;
        };

        const measure = () => {
            const { clientWidth, scrollWidth } = container;
            scrollbar.hidden = scrollWidth <= clientWidth;
            scrollbar.style.setProperty('--thumb-width', `${(clientWidth / scrollWidth) * 100}%`);
            syncPosition();
        };

        const observer = new ResizeObserver(measure);
        observer.observe(container);
        if (container.firstElementChild) observer.observe(container.firstElementChild);
        container.addEventListener('scroll', syncPosition);

        return () => {
            observer.disconnect();
            container.removeEventListener('scroll', syncPosition);
        };
    }, []);

    return (
        <div>
            <input
                aria-controls={`${titleId}-scroll`}
                aria-label={'Горизонтальная прокрутка таблицы'}
                className={s['scrollbar']}
                defaultValue={0}
                hidden
                onInput={(event) => {
                    const container = containerRef.current;
                    if (!container) return;

                    const distance = container.scrollWidth - container.clientWidth;
                    container.scrollLeft = (event.currentTarget.valueAsNumber / 100) * distance;
                }}
                ref={scrollbarRef}
                type={'range'}
            />
            <div
                aria-describedby={descriptionId}
                aria-labelledby={titleId}
                className={s['container']}
                id={`${titleId}-scroll`}
                ref={containerRef}
                role={'region'}
                tabIndex={0}
            >
                {children}
            </div>
        </div>
    );
};

export default TableScroll;
