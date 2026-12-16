import type { Profile } from "@content/types";
import { getSocialLinks } from "@/lib/site-identity";

export function ContactDetails({ profile }: { profile: Profile | null }) {
  const socialLinks = getSocialLinks(profile);
  const details = [
    {
      label: "Email",
      value: profile?.email,
      href: profile?.email ? `mailto:${profile.email}` : undefined,
    },
    {
      label: "Phone",
      value: profile?.phone,
      href: profile?.phone
        ? `tel:${profile.phone.replace(/\s/g, "")}`
        : undefined,
    },
    { label: "Location", value: profile?.location },
  ].filter((item) => item.value);

  return (
    <div className="space-y-10">
      {details.length ? (
        <dl className="glass divide-border divide-y rounded-2xl px-5">
          {details.map((item) => (
            <div key={item.label} className="py-4">
              <dt className="section-label">{item.label}</dt>
              <dd className="mt-1">
                {item.href ? (
                  <a href={item.href} className="hover:text-accent break-all">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {socialLinks.length ? (
        <div className="space-y-3">
          <h3 className="section-label">Elsewhere</h3>
          <ul className="space-y-2">
            {socialLinks.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
