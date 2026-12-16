import Link from "next/link";
import { navItems } from "@/constants/navigation";
import { getSiteIdentity } from "@/lib/site-identity";

const linkClass =
  "text-muted-foreground hover:text-accent focus-visible:ring-ring rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2";

/**
 * Compact floating footer that mirrors the navbar: same width, same three-zone
 * grid, so the name, links and contact line up with the navbar above.
 */
export async function SiteFooter() {
  const { name, profile, settings, socialLinks } = await getSiteIdentity();
  const year = new Date().getFullYear();

  const contact = [
    profile?.email
      ? { label: profile.email, href: `mailto:${profile.email}` }
      : null,
    profile?.phone ? { label: profile.phone } : null,
    ...socialLinks.map((link) => ({
      label: link.label,
      href: link.url,
      external: true,
    })),
  ].filter(Boolean) as { label: string; href?: string; external?: boolean }[];

  return (
    <footer className="mt-20 px-3 pb-3 sm:px-5 sm:pb-4">
      <div className="glass mx-auto max-w-6xl rounded-2xl">
        <div className="flex flex-col items-center gap-3 px-4 py-4 text-center sm:px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:pr-2 lg:text-left">
          <p className="truncate text-base font-semibold tracking-tight sm:text-lg">
            {name}
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-0.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {contact.length ? (
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm lg:justify-end lg:pr-3">
              {contact.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-muted-foreground hover:text-accent break-all transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <span aria-hidden="true" className="hidden lg:block" />
          )}
        </div>

        <div className="border-border border-t px-4 py-2.5 sm:px-5">
          <p className="text-muted-foreground text-center text-xs lg:text-left">
            {settings?.copyrightText ??
              `© ${year} ${name}. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
