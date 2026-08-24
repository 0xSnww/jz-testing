import { groupPages } from "@/app/content-data";
import { ContentOverlay } from "@/components/ContentOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const data = groupPages.safety;
const titleId = "route-overlay-title-safety";

/* A named parallel slot does not contribute metadata (only `children` does),
   so the title is applied by RouteOverlay on the client instead. */
const documentTitle = `Safety | JZ Group`;

export default function SafetyOverlayPage() {
  return (
    <RouteOverlay labelledBy={titleId} documentTitle={documentTitle}>
      <ContentOverlay data={data} titleId={titleId} />
    </RouteOverlay>
  );
}
