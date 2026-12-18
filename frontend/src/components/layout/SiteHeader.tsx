import { resumeDownloadUrl } from "@/lib/sanity-files";
import { getSiteIdentity } from "@/lib/site-identity";
import { FloatingActions } from "./FloatingActions";
import { MainNav } from "./MainNav";

export async function SiteHeader() {
  const { name, profile } = await getSiteIdentity();
  const resumeHref = profile?.resumeUrl
    ? resumeDownloadUrl(profile.resumeUrl, name)
    : undefined;
  return (
    <>
      <MainNav siteName={name} resumeHref={resumeHref} />
      <FloatingActions />
    </>
  );
}
