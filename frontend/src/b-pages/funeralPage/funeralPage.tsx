import Faq from '@/c-widgets/faq/faq';
import FuneralServices from '@/c-widgets/funeralServices/funeralServices';
import PageContent from '@/c-widgets/pageContent/pageContent';
import ServiceDetails from '@/c-widgets/serviceDetails/serviceDetails';
import { pages } from '@/d-shared/config/navigation';
import { funeralFaqItems } from '@/d-shared/data/faqItems';
import { funeralReviewsItems } from '@/d-shared/data/reviewsItems';
import { serviceDetailsItems } from '@/d-shared/data/serviceDetailsItems';
import { inlineText } from '@/d-shared/utils/inlineText';

const MAIN_DESCRIPTION = inlineText`
    Организуем похороны от первого звонка до захоронения: перевозка в морг,
    документы, кладбище, катафалк, бригада, прощание и сопровождение семьи.
`;

const FuneralPage = () => (
    <PageContent
        mainDescription={MAIN_DESCRIPTION}
        mainHeader={'Сколько стоят похороны и захоронение на кладбище в Хабаровске'}
        page={pages.funeral}
        reviewItems={funeralReviewsItems}
        showReviews={true}
    >
        <ServiceDetails details={serviceDetailsItems.funeral} />
        <FuneralServices />
        <Faq
            items={funeralFaqItems}
            surface
        />
    </PageContent>
);

export default FuneralPage;
