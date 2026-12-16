import { getSiteIdentity } from "@/lib/site-identity";
import { FloatingActions } from "./FloatingActions";
import { MainNav } from "./MainNav";

export async function SiteHeader() {
  const { name, profile } = await getSiteIdentity();
  return (
    <>
      <MainNav siteName={name} />
      <FloatingActions resumeUrl={profile?.resumeUrl} personName={name} />
    </>
  );
}
