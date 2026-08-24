import { groupPages } from "@/app/content-data";
import { ContentOverlay } from "@/components/ContentOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const data = groupPages.about;
const titleId = "route-overlay-title-about";

/* A named parallel slot does not contribute metadata (only `children` does),
   so the title is applied by RouteOverlay on the client instead. */
const documentTitle = `About | JZ Group`;

export default function AboutOverlayPage() {
  return (
    <RouteOverlay labelledBy={titleId} documentTitle={documentTitle}>
      <ContentOverlay data={data} titleId={titleId} />
    </RouteOverlay>
  );
}
