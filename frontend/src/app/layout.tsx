import type { Metadata } from "next";
import { Great_Vibes, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { getSiteIdentity } from "@/lib/site-identity";
import { siteUrl } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script-face",
});

export async function generateMetadata(): Promise<Metadata> {
  const { name, settings, profile } = await getSiteIdentity();
  const description =
    settings?.seoDescription ??
    profile?.shortIntroduction ??
    "Civil engineering projects, expertise and interactive 3D models.";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings?.seoTitle ?? name,
      template: `%s | ${name}`,
    },
    description,
    openGraph: { siteName: name, type: "website" },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${body.variable} ${script.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <noscript>
          <style>
            {"[data-reveal]{opacity:1!important;transform:none!important}"}
          </style>
        </noscript>
      </head>
      <body className="min-h-svh antialiased">{children}</body>
    </html>
  );
}
