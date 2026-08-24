import { templates } from "@/app/division-data";
import { DivisionOverlay } from "@/components/DivisionOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const data = templates["development"];
const titleId = "route-overlay-title-development";

/* A named parallel slot does not contribute metadata (only `children` does),
   so the title is applied by RouteOverlay on the client instead. */
const documentTitle = `${data.name} | JZ Group`;

export default function DevelopmentOverlayPage() {
  return (
    <RouteOverlay labelledBy={titleId} documentTitle={documentTitle}>
      <DivisionOverlay data={data} titleId={titleId} />
    </RouteOverlay>
  );
}
