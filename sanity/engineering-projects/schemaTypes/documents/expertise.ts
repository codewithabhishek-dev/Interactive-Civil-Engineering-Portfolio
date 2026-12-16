import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { defineField, defineType } from "sanity";
import { displayOrderField } from "../fields";

export const expertise = defineType({
  name: "expertise",
  title: "Expertise",
  type: "document",
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: "name",
      title: "Skill or Area of Expertise",
      description:
        "For example: Structural Analysis, AutoCAD, ETABS, Site Supervision.",
      type: "string",
      validation: (rule) =>
        rule.required().error("Please enter the skill name."),
    }),
    defineField({
      name: "category",
      title: "Group",
      description: "Used to group related skills together.",
      type: "string",
      options: {
        list: [
          { title: "Engineering Skills", value: "engineering" },
          { title: "Software & Tools", value: "software" },
          { title: "Management & Professional", value: "management" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "proficiency",
      title: "Level (optional)",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Familiar", value: "familiar" },
          { title: "Proficient", value: "proficient" },
          { title: "Expert", value: "expert" },
        ],
      },
    }),
    defineField({
      name: "description",
      title: "Description (optional)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "icon",
      title: "Icon (optional)",
      description: "A small square picture, such as a software logo.",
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
  preview: { select: { title: "name", subtitle: "category", media: "icon" } },
});
