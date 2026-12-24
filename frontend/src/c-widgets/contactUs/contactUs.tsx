import clsx from 'clsx';
import Link from 'next/link';

import { agency } from '@/d-shared/config/agency';

import s from './contactUs.module.scss';

const ContactUs = () => (
    <section
        aria-labelledby={'contacts-title'}
        className={clsx('section-wrapper', s['wrapper'])}
        id={'ContactUs'}
    >
        <div className={clsx('content-wrapper', 'content')}>
            <div className={'header'}>
                <p>Мы на связи круглосуточно и поможем сориентироваться в первых шагах</p>
                <h2 id={'contacts-title'}>Контакты</h2>
            </div>
            <div className={s['info-wrapper']}>
                <p className={s['main-info']}>
                    В трудную минуту важно знать, что есть тот, к кому можно обратиться. Наша
                    команда дежурит без выходных и перерывов, чтобы в любой момент оказать вам
                    профессиональную помощь и поддержку.
                </p>
                <div className={s['phone-info']}>
                    <h3>Телефон для экстренных вызовов и консультаций:</h3>
                    <div className={s['phone-link']}>
                        <Link href={agency.phoneLink}>{agency.phoneLabel}</Link>
                    </div>
                    <p>
                        По этому номеру вы можете получить бесплатную консультацию, вызвать нашего
                        агента на дом или в морг, задать любой вопрос. Мы на связи всегда.
                    </p>
                </div>
                <div className={s['address-info']}>
                    <h3>Наш адрес для личного визита:</h3>
                    <div className={s['address-link']}>
                        <Link
                            href={agency.twoGis}
                            rel={'noopener noreferrer'}
                            target={'_blank'}
                        >
                            {`город ${agency.address.city}, ${agency.address.street}`}
                        </Link>
                    </div>
                    <p>
                        Если вам нужно встретиться с нашим менеджером лично, чтобы обсудить все
                        детали в спокойной обстановке, мы ждём вас по этому адресу.
                    </p>
                </div>
                <div className={s['schedule-info']}>
                    <h3>График работы:</h3>
                    <p>Круглосуточно, без выходных и перерывов</p>
                    <p>
                        Телефон всегда активен. Если звоните ночью, не сомневайтесь - мы обязательно
                        ответим и поможем.
                    </p>
                </div>
            </div>
        </div>
    </section>
);

export default ContactUs;
