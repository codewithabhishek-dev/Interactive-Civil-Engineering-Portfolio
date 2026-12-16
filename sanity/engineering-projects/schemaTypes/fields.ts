import { defineField } from "sanity";

export const altTextField = defineField({
  name: "alt",
  title: "Picture Description (for screen readers and search engines)",
  description:
    "Describe what the picture shows in one short sentence, e.g. “Steel truss bridge over the river at sunset”.",
  type: "string",
  validation: (rule) =>
    rule.required().error("Please describe the picture in a few words."),
});

export const displayOrderField = defineField({
  name: "displayOrder",
  title: "Display Order",
  description:
    "Items with a smaller number appear first. Leave empty to show it after the numbered items.",
  type: "number",
  validation: (rule) =>
    rule.integer().min(0).error("Please enter a whole number, 0 or higher."),
});

export const currentYear = new Date().getFullYear();

export function yearField(
  name: string,
  title: string,
  description: string,
  group?: string,
) {
  return defineField({
    name,
    title,
    description,
    group,
    type: "number",
    validation: (rule) =>
      rule
        .integer()
        .min(1950)
        .max(currentYear + 10)
        .error(
          `Please enter a four-digit year between 1950 and ${currentYear + 10}.`,
        ),
  });
}
