import type { ProductCategory } from '@/d-shared/api/types';

import Feedback from '@/c-widgets/feedback/feedback';
import PageContent from '@/c-widgets/pageContent/pageContent';
import ProductCategories from '@/c-widgets/products/productCategories/productCategories';
import Reviews from '@/c-widgets/reviews/reviews';
import { pages } from '@/d-shared/config/navigation';
import { inlineText } from '@/d-shared/utils/inlineText';

type ProductsPageProps = {
    initialCategories?: ProductCategory[] | undefined;
};

const MAIN_DESCRIPTION = inlineText`
    Подберём ритуальные товары и принадлежности для похорон и благоустройства захоронений:
    гробы, венки, кресты, памятники, урны, корзины, вазы и другие категории.
`;

const ProductsPage = (props: ProductsPageProps) => (
    <PageContent
        mainDescription={MAIN_DESCRIPTION}
        mainHeader={'Ритуальные товары и принадлежности в Хабаровске'}
        page={pages.products}
        showFeedback={false}
    >
        <ProductCategories categories={props.initialCategories} />
        <Feedback paper />
        <Reviews highlighted />
    </PageContent>
);

export default ProductsPage;
