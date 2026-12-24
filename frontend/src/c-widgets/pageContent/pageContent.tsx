import type { ReactNode } from 'react';

import type { PageLink } from '@/d-shared/config/navigation';
import type { ReviewItem } from '@/d-shared/data/reviewsItems';

import Feedback from '@/c-widgets/feedback/feedback';
import Main from '@/c-widgets/main/main';
import Reviews from '@/c-widgets/reviews/reviews';

type PageContentProps = {
    children?: ReactNode;
    mainDescription?: string;
    mainHeader: string;
    page: PageLink;
    reviewItems?: ReviewItem[];
    showLandscape?: boolean;
    showFeedback?: boolean;
    showReviews?: boolean;
};

const PageContent = ({
    children,
    mainDescription,
    mainHeader,
    page,
    reviewItems,
    showLandscape = false,
    showFeedback = true,
    showReviews = false,
}: PageContentProps) => (
    <div className={'page-container page-sections'}>
        <Main
            description={mainDescription}
            header={mainHeader}
            page={page}
            showLandscape={showLandscape}
        />
        {children}
        {showFeedback && <Feedback />}
        {showReviews && <Reviews items={reviewItems} />}
    </div>
);

export default PageContent;
