import { CaseIcon } from "@sanity/icons/Case";
import { defineArrayMember, defineField, defineType } from "sanity";

export const experience = defineType({
  name: "experience",
  title: "Professional Experience",
  type: "document",
  icon: CaseIcon,
  fields: [
    defineField({
      name: "company",
      title: "Company or Organisation",
      type: "string",
      validation: (rule) =>
        rule.required().error("Please enter the company name."),
    }),
    defineField({
      name: "jobTitle",
      title: "Your Job Title",
      type: "string",
      validation: (rule) =>
        rule.required().error("Please enter your job title."),
    }),
    defineField({
      name: "employmentType",
      title: "Type of Employment",
      type: "string",
      options: {
        list: [
          { title: "Full-time", value: "full-time" },
          { title: "Part-time", value: "part-time" },
          { title: "Contract", value: "contract" },
          { title: "Internship", value: "internship" },
          { title: "Freelance / Consulting", value: "freelance" },
        ],
      },
    }),
    defineField({
      name: "location",
      title: "Location",
      description: "City and country.",
      type: "string",
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      options: { dateFormat: "MMMM YYYY" },
      validation: (rule) =>
        rule.required().error("Please choose the start date."),
    }),
    defineField({
      name: "currentlyWorking",
      title: "I Currently Work Here",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      options: { dateFormat: "MMMM YYYY" },
      hidden: ({ parent }) => Boolean(parent?.currentlyWorking),
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const startDate = (
            context.parent as { startDate?: string } | undefined
          )?.startDate;
          return endDate && startDate && endDate < startDate
            ? "The end date cannot be earlier than the start date."
            : true;
        }),
    }),
    defineField({
      name: "responsibilities",
      title: "Key Responsibilities",
      description: "Add one item for each main duty or achievement.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "description",
      title: "Description (optional)",
      type: "text",
      rows: 3,
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "startDateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
  ],
  preview: { select: { title: "jobTitle", subtitle: "company" } },
});
