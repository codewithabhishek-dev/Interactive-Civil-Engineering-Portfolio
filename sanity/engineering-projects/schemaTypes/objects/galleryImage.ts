import { defineField, defineType } from "sanity";
import { altTextField } from "../fields";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    altTextField,
    defineField({
      name: "caption",
      title: "Caption (optional)",
      description:
        "A short text shown under the photo, e.g. “Foundation work, March 2022”.",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "caption", subtitle: "alt", media: "asset" },
  },
});
