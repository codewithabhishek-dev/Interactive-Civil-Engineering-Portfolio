import { defineField, defineType } from "sanity";

export const areaMeasurement = defineType({
  name: "areaMeasurement",
  title: "Area",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({
      name: "value",
      title: "Area",
      type: "number",
      validation: (rule) =>
        rule.positive().error("Please enter a number greater than 0."),
    }),
    defineField({
      name: "unit",
      title: "Unit",
      type: "string",
      initialValue: "sqm",
      options: {
        layout: "radio",
        list: [
          { title: "Square metres (m²)", value: "sqm" },
          { title: "Square feet (ft²)", value: "sqft" },
        ],
      },
    }),
  ],
  preview: {
    select: { value: "value", unit: "unit" },
    prepare: ({ value, unit }) => ({
      title: value ? `${value} ${unit === "sqft" ? "ft²" : "m²"}` : "Not set",
    }),
  },
});
