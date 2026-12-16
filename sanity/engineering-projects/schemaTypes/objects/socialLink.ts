import { defineField, defineType } from "sanity";

export const socialLink = defineType({
  name: "socialLink",
  title: "Social Link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform Name",
      description: "For example: GitHub, YouTube, X (Twitter), Behance.",
      type: "string",
      validation: (rule) =>
        rule.required().error("Please enter the platform name."),
    }),
    defineField({
      name: "url",
      title: "Link (URL)",
      description: "Paste the full address, starting with https://",
      type: "url",
      validation: (rule) =>
        rule
          .required()
          .uri({ scheme: ["https", "http"] })
          .error("Please paste a full web address starting with https://"),
    }),
  ],
  preview: { select: { title: "platform", subtitle: "url" } },
});
