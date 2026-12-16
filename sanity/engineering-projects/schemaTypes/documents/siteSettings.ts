import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Website Settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "seo", title: "Google & Social Sharing" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "siteName",
      title: "Website Name",
      description: "Shown in the browser tab and the top of the website.",
      type: "string",
      group: "general",
      validation: (rule) =>
        rule.required().error("Please enter the website name."),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      description:
        "A short phrase under the name, e.g. “Building safe, lasting structures”.",
      type: "string",
      group: "general",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "accessibleImage",
      group: "general",
    }),
    defineField({
      name: "favicon",
      title: "Browser Tab Icon (Favicon)",
      description:
        "A small square picture, at least 256×256 pixels. PNG works best.",
      type: "image",
      group: "general",
    }),
    defineField({
      name: "seoTitle",
      title: "Default Title in Google Results",
      description: "Up to about 60 characters.",
      type: "string",
      group: "seo",
      validation: (rule) =>
        rule.max(70).warning("Long titles may be cut off in Google."),
    }),
    defineField({
      name: "seoDescription",
      title: "Default Description in Google Results",
      description: "Up to about 160 characters.",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) =>
        rule.max(200).warning("Long descriptions may be cut off in Google."),
    }),
    defineField({
      name: "socialImage",
      title: "Default Picture When the Website Is Shared",
      description:
        "Shown when the link is shared on WhatsApp, Facebook or LinkedIn. 1200×630 pixels is ideal.",
      type: "accessibleImage",
      group: "seo",
    }),
    defineField({
      name: "footerDescription",
      title: "Footer Text",
      type: "text",
      rows: 2,
      group: "footer",
    }),
    defineField({
      name: "copyrightText",
      title: "Copyright Text",
      description: "For example: © 2026 Your Name. All rights reserved.",
      type: "string",
      group: "footer",
    }),
  ],
  preview: { select: { title: "siteName", media: "logo" } },
});
