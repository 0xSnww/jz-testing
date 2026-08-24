import { templates } from "@/app/division-data";
import { DivisionOverlay } from "@/components/DivisionOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const data = templates["waste-management"];
const titleId = "route-overlay-title-waste-management";

/* A named parallel slot does not contribute metadata (only `children` does),
   so the title is applied by RouteOverlay on the client instead. */
const documentTitle = `${data.name} | JZ Group`;

export default function WasteManagementOverlayPage() {
  return (
    <RouteOverlay labelledBy={titleId} documentTitle={documentTitle}>
      <DivisionOverlay data={data} titleId={titleId} />
    </RouteOverlay>
  );
}
