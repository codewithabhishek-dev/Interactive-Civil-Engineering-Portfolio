import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  icon: UserIcon,
  groups: [
    { name: "about", title: "About You", default: true },
    { name: "contact", title: "Contact & Social Links" },
    { name: "files", title: "Resume / CV" },
  ],
  fields: [
    defineField({
      name: "fullName",
      title: "Your Full Name",
      type: "string",
      group: "about",
      validation: (rule) =>
        rule.required().error("Please enter your full name."),
    }),
    defineField({
      name: "professionalTitle",
      title: "Professional Title",
      description: "For example: Structural Engineer, Civil Engineer.",
      type: "string",
      group: "about",
      validation: (rule) =>
        rule.required().error("Please enter your professional title."),
    }),
    defineField({
      name: "designation",
      title: "Professional Designation (optional)",
      description:
        "Licences or memberships, e.g. “Chartered Engineer (CEng)”, “Registered PE”.",
      type: "string",
      group: "about",
    }),
    defineField({
      name: "shortIntroduction",
      title: "Short Introduction",
      description: "One or two sentences shown at the very top of the website.",
      type: "text",
      rows: 3,
      group: "about",
      validation: (rule) =>
        rule
          .required()
          .max(300)
          .error("Please write a short introduction (up to 300 characters)."),
    }),
    defineField({
      name: "biography",
      title: "Biography",
      description:
        "Tell your professional story. Press Enter to start a new paragraph.",
      type: "array",
      group: "about",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [{ title: "Bullet list", value: "bullet" }],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [],
          },
        }),
      ],
    }),
    defineField({
      name: "engineeringApproach",
      title: "Your Engineering Approach (optional)",
      description:
        "A short paragraph on how you approach design, planning, structural safety and construction. Shown on the homepage.",
      type: "text",
      rows: 5,
      group: "about",
    }),
    defineField({
      name: "achievements",
      title: "Achievements (optional)",
      description: "Add one item for each achievement or award.",
      type: "array",
      group: "about",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "certifications",
      title: "Certifications (optional)",
      description: "Add one item for each certification or licence.",
      type: "array",
      group: "about",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "photo",
      title: "Your Profile Photograph",
      description:
        "A clear, well-lit photo of your face. A portrait-style photo works best.",
      type: "accessibleImage",
      group: "about",
      validation: (rule) =>
        rule.required().error("Please upload your photograph."),
    }),
    defineField({
      name: "location",
      title: "Where You Are Based",
      description: "For example: Kathmandu, Nepal.",
      type: "string",
      group: "about",
    }),
    defineField({
      name: "yearsOfExperience",
      title: "Years of Experience",
      type: "number",
      group: "about",
      validation: (rule) =>
        rule
          .integer()
          .min(0)
          .max(70)
          .error("Please enter a whole number between 0 and 70."),
    }),
    defineField({
      name: "email",
      title: "Email Address",
      description: "Shown on the website's contact section.",
      type: "string",
      group: "contact",
      validation: (rule) =>
        rule
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { name: "email" })
          .error("Please enter a valid email address, like name@example.com."),
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      description: "Include the country code, e.g. +977 98XXXXXXXX.",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn Link",
      type: "url",
      group: "contact",
      validation: (rule) =>
        rule
          .uri({ scheme: ["https", "http"] })
          .error("Please paste a full web address starting with https://"),
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook Link",
      type: "url",
      group: "contact",
      validation: (rule) =>
        rule
          .uri({ scheme: ["https", "http"] })
          .error("Please paste a full web address starting with https://"),
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram Link",
      type: "url",
      group: "contact",
      validation: (rule) =>
        rule
          .uri({ scheme: ["https", "http"] })
          .error("Please paste a full web address starting with https://"),
    }),
    defineField({
      name: "otherSocialLinks",
      title: "Other Links",
      description: "Add any other profile, such as YouTube, GitHub or Behance.",
      type: "array",
      group: "contact",
      of: [defineArrayMember({ type: "socialLink" })],
    }),
    defineField({
      name: "resume",
      title: "Upload Your Resume / CV",
      description: "A PDF file is best. Visitors will be able to download it.",
      type: "file",
      group: "files",
      options: { accept: ".pdf,application/pdf" },
    }),
  ],
  preview: {
    select: {
      title: "fullName",
      subtitle: "professionalTitle",
      media: "photo",
    },
  },
});
