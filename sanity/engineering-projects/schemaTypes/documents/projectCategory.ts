import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";
import { displayOrderField } from "../fields";

export const projectCategory = defineType({
  name: "projectCategory",
  title: "Project Category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "name",
      title: "Category Name",
      description: "For example: Bridges, Residential Buildings, Roads.",
      type: "string",
      validation: (rule) =>
        rule.required().error("Please enter a category name."),
    }),
    defineField({
      name: "slug",
      title: "Category URL",
      description: "Click “Generate” to create it from the name.",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) =>
        rule.required().error("Please click “Generate” to create the URL."),
    }),
    defineField({
      name: "description",
      title: "Description (optional)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Category Picture (optional)",
      type: "accessibleImage",
    }),
    displayOrderField,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "description", media: "image" },
  },
});
