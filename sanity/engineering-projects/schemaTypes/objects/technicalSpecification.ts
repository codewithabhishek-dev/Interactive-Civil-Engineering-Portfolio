import { defineField, defineType } from "sanity";

export const technicalSpecification = defineType({
  name: "technicalSpecification",
  title: "Technical Specification",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "What is being described?",
      description: "For example: Concrete grade, Pile depth, Span length.",
      type: "string",
      validation: (rule) => rule.required().error("Please enter a label."),
    }),
    defineField({
      name: "value",
      title: "Value",
      description: "For example: M30, 18 m, 45 m.",
      type: "string",
      validation: (rule) => rule.required().error("Please enter a value."),
    }),
  ],
  preview: { select: { title: "label", subtitle: "value" } },
});
