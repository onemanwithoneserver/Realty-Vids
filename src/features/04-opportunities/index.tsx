import { useState } from "react";
import { useIsMobile } from "../../lib/viewport";
import type { OpportunityDeal } from "../../lib/opportunities-store";
import { useLikedPosts } from "../01-feed/data";
import { FeedReelsSlider } from "../01-feed/desktop";
import {
  OpportunityDetailDialog,
  opportunityToVideoPost,
  page,
  type OpportunitiesProps,
} from "./data";
import { DesktopOpportunities } from "./desktop";
import { MobileOpportunities } from "./mobile";

export { page };
export type { OpportunitiesProps };

export default function VideoOpportunitiesHome(props: OpportunitiesProps) {
  const isMobile = useIsMobile();
  const { likedIds, toggleLike } = useLikedPosts();
  const [viewer, setViewer] = useState<{ deals: readonly OpportunityDeal[]; selectedId: string } | null>(null);
  const [detailModal, setDetailModal] = useState<{
    deals: readonly OpportunityDeal[];
    deal: OpportunityDeal;
  } | null>(null);

  const onPlayDeal = (deals: readonly OpportunityDeal[], selectedId: string) => {
    setViewer({ deals, selectedId });
  };

  const onMoreDeal = (deals: readonly OpportunityDeal[], deal: OpportunityDeal) => {
    setDetailModal({ deals, deal });
  };

  return (
    <>
      {isMobile
        ? <MobileOpportunities {...props} onPlayDeal={onPlayDeal} onMoreDeal={onMoreDeal} />
        : <DesktopOpportunities {...props} onPlayDeal={onPlayDeal} onMoreDeal={onMoreDeal} />}
      <OpportunityDetailDialog
        deal={detailModal?.deal ?? null}
        isSaved={detailModal ? props.saved.has(detailModal.deal.id) : false}
        onToggleSave={() => {
          if (detailModal) props.toggle(detailModal.deal.id);
        }}
        onClose={() => setDetailModal(null)}
        onPlay={() => {
          if (!detailModal) return;
          const { deals, deal } = detailModal;
          setDetailModal(null);
          setViewer({ deals, selectedId: deal.id });
        }}
      />
      {viewer && (
        <FeedReelsSlider
          posts={viewer.deals.map(opportunityToVideoPost)}
          initialIndex={viewer.deals.findIndex((deal) => deal.id === viewer.selectedId)}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          saved={props.saved}
          toggle={props.toggle}
          onClose={() => setViewer(null)}
        />
      )}
    </>
  );
}
