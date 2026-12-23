import { useState } from "react";
import { useIsMobile } from "../../lib/viewport";
import {
  DiscoverDetailDialog,
  page,
  type DiscoverPropertyVideo,
  type DiscoverProps,
} from "./data";
import { DesktopDiscover } from "./desktop";
import { MobileDiscover } from "./mobile";

export { page };
export type { DiscoverProps };

export default function DiscoverHome(props: DiscoverProps) {
  const isMobile = useIsMobile();
  const [detailItem, setDetailItem] = useState<DiscoverPropertyVideo | null>(null);

  return (
    <>
      {isMobile
        ? <MobileDiscover {...props} onMoreItem={setDetailItem} />
        : <DesktopDiscover {...props} onMoreItem={setDetailItem} />}
      <DiscoverDetailDialog
        item={detailItem}
        isSaved={detailItem ? props.saved.has(detailItem.id) : false}
        onToggleSave={() => {
          if (detailItem) props.toggle(detailItem.id);
        }}
        onClose={() => setDetailItem(null)}
        onViewDetails={(item) => {
          setDetailItem(null);
          if (item.market === "secondary") {
            props.onProperty();
          } else {
            props.onProject();
          }
        }}
      />
    </>
  );
}
