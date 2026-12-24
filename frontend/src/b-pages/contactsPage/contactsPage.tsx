import ContactUs from '@/c-widgets/contactUs/contactUs';
import PageContent from '@/c-widgets/pageContent/pageContent';
import { pages } from '@/d-shared/config/navigation';
import { inlineText } from '@/d-shared/utils/inlineText';

const MAIN_DESCRIPTION = inlineText`
    Свяжитесь с Грань ДВ по телефону, WhatsApp или Telegram. Подскажем порядок действий,
    примем срочную заявку и поможем с организацией ритуальных услуг.
`;

const ContactsPage = () => (
    <PageContent
        mainDescription={MAIN_DESCRIPTION}
        mainHeader={'Контакты ритуального агентства в Хабаровске'}
        page={pages.contacts}
        showReviews={true}
    >
        <ContactUs />
    </PageContent>
);

export default ContactsPage;
