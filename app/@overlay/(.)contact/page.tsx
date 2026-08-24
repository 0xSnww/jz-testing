import { groupPages } from "@/app/content-data";
import { ContentOverlay } from "@/components/ContentOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const data = groupPages.contact;
const titleId = "route-overlay-title-contact";

/* A named parallel slot does not contribute metadata (only `children` does),
   so the title is applied by RouteOverlay on the client instead. */
const documentTitle = "Contact | JZ Group";

type ContactOverlayProps = { searchParams: Promise<{ division?: string }> };

export default async function ContactOverlayPage({ searchParams }: ContactOverlayProps) {
  const { division } = await searchParams;

  return (
    <RouteOverlay labelledBy={titleId} documentTitle={documentTitle} dismissOnBackdrop={false}>
      <ContentOverlay data={data} titleId={titleId} defaultDivision={division} />
    </RouteOverlay>
  );
}
