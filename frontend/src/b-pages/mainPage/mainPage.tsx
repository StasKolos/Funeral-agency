import Advantages from '@/c-widgets/advantages/advantages';
import Examples from '@/c-widgets/examples/examples';
import Faq from '@/c-widgets/faq/faq';
import Feedback from '@/c-widgets/feedback/feedback';
import Law from '@/c-widgets/law/law';
import PageContent from '@/c-widgets/pageContent/pageContent';
import Reviews from '@/c-widgets/reviews/reviews';
import Services from '@/c-widgets/services/services';
import Steps from '@/c-widgets/steps/steps';
import { pages } from '@/d-shared/config/navigation';

const MainPage = () => (
    <PageContent
        mainHeader={'Ритуальные услуги в Хабаровске'}
        page={pages.home}
        showFeedback={false}
        showLandscape={true}
    >
        <Advantages />
        <Steps />
        <Services />
        <Feedback paper />
        <Examples />
        <Faq />
        <Reviews highlighted />
        <Law />
    </PageContent>
);

export default MainPage;
