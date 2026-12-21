import { useState } from "react";
import { useIsMobile } from "../../lib/viewport";
import type { OpportunityDeal } from "../../lib/opportunities-store";
import { useLikedPosts } from "../01-feed/data";
import { FeedReelsSlider } from "../01-feed/desktop";
import { opportunityToVideoPost, page, type OpportunitiesProps } from "./data";
import { DesktopOpportunities } from "./desktop";
import { MobileOpportunities } from "./mobile";

export { page };
export type { OpportunitiesProps };

export default function VideoOpportunitiesHome(props: OpportunitiesProps) {
  const isMobile = useIsMobile();
  const { likedIds, toggleLike } = useLikedPosts();
  const [viewer, setViewer] = useState<{ deals: readonly OpportunityDeal[]; selectedId: string } | null>(null);
  const onPlayDeal = (deals: readonly OpportunityDeal[], selectedId: string) => {
    setViewer({ deals, selectedId });
  };

  return (
    <>
      {isMobile
        ? <MobileOpportunities {...props} onPlayDeal={onPlayDeal} />
        : <DesktopOpportunities {...props} onPlayDeal={onPlayDeal} />}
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
