import { BookIcon } from "@sanity/icons/Book";
import { defineField, defineType } from "sanity";
import { currentYear, yearField } from "../fields";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({
      name: "institution",
      title: "School / University Name",
      type: "string",
      validation: (rule) =>
        rule.required().error("Please enter the institution name."),
    }),
    defineField({
      name: "degree",
      title: "Degree or Qualification",
      description: "For example: Bachelor of Engineering, Master of Science.",
      type: "string",
      validation: (rule) => rule.required().error("Please enter the degree."),
    }),
    defineField({
      name: "fieldOfStudy",
      title: "Field of Study",
      description: "For example: Civil Engineering, Structural Engineering.",
      type: "string",
    }),
    yearField("startYear", "Year You Started", "For example: 2015."),
    defineField({
      ...yearField(
        "endYear",
        "Year You Finished",
        "Leave empty if you are still studying.",
      ),
      hidden: ({ parent }) => Boolean(parent?.currentlyStudying),
      validation: (rule) =>
        rule
          .integer()
          .min(1950)
          .max(currentYear + 10)
          .custom((endYear, context) => {
            const startYear = (
              context.parent as { startYear?: number } | undefined
            )?.startYear;
            return endYear && startYear && endYear < startYear
              ? "The finishing year cannot be earlier than the starting year."
              : true;
          }),
    }),
    defineField({
      name: "currentlyStudying",
      title: "I Am Still Studying Here",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "location",
      title: "Where Is It Located?",
      description: "City and country.",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description (optional)",
      description: "Thesis topic, honours, or anything you want to highlight.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "logo",
      title: "Institution Logo (optional)",
      type: "accessibleImage",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "startYearDesc",
      by: [{ field: "startYear", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "institution", subtitle: "degree", media: "logo" },
  },
});
