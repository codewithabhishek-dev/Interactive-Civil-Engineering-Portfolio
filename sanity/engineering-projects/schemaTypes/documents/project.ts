import { ProjectsIcon } from "@sanity/icons/Projects";
import { defineArrayMember, defineField, defineType } from "sanity";
import { yearField } from "../fields";

const stringList = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    group: "technical",
    of: [defineArrayMember({ type: "string" })],
  });

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: ProjectsIcon,
  groups: [
    { name: "basics", title: "Basic Information", default: true },
    { name: "images", title: "Photos" },
    { name: "technical", title: "Technical Details" },
    { name: "model", title: "3D Model" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      group: "basics",
      validation: (rule) =>
        rule.required().error("Please enter the project title."),
    }),
    defineField({
      name: "slug",
      title: "Project URL",
      description:
        "The web address of this project, e.g. “river-bridge” gives /projects/river-bridge. Click “Generate” to create it from the title.",
      type: "slug",
      group: "basics",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule
          .required()
          .error("Please click “Generate” to create the project URL."),
    }),
    defineField({
      name: "category",
      title: "Project Category",
      description:
        "Pick a category. Create categories first under “Project Categories”.",
      type: "reference",
      group: "basics",
      to: [{ type: "projectCategory" }],
      validation: (rule) => rule.required().error("Please choose a category."),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      description: "One or two sentences, shown on the project card.",
      type: "text",
      rows: 3,
      group: "basics",
      validation: (rule) =>
        rule
          .required()
          .max(300)
          .error("Please write a short description (up to 300 characters)."),
    }),
    defineField({
      name: "fullDescription",
      title: "Full Description",
      description:
        "Describe the project in detail. Press Enter for a new paragraph.",
      type: "array",
      group: "basics",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h3" },
          ],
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
      name: "featured",
      title: "Show This Project on the Homepage",
      description: "Turn on to highlight this project on the homepage.",
      type: "boolean",
      group: "basics",
      initialValue: false,
    }),
    defineField({
      name: "status",
      title: "Project Status",
      type: "string",
      group: "basics",
      initialValue: "completed",
      options: {
        layout: "radio",
        list: [
          { title: "Completed", value: "completed" },
          { title: "Under construction", value: "in-progress" },
          { title: "Planned / Design stage", value: "planned" },
        ],
      },
      validation: (rule) =>
        rule.required().error("Please choose the project status."),
    }),
    yearField(
      "completionYear",
      "Year of Completion",
      "Leave empty if the project is not finished yet.",
      "basics",
    ),
    defineField({
      name: "location",
      title: "Project Location",
      description: "City and country, e.g. Pokhara, Nepal.",
      type: "string",
      group: "basics",
    }),
    defineField({
      name: "coverImage",
      title: "Main Cover Photo",
      description:
        "The best photo of the project. It appears at the top of the project page.",
      type: "accessibleImage",
      group: "images",
      validation: (rule) =>
        rule.required().error("Please upload a cover photo."),
    }),
    defineField({
      name: "thumbnail",
      title: "Small Card Picture (optional)",
      description:
        "A different picture for the project card. If left empty, the cover photo is used.",
      type: "accessibleImage",
      group: "images",
    }),
    defineField({
      name: "gallery",
      title: "Photo Gallery",
      description: "Add as many photos as you like. Drag to change the order.",
      type: "array",
      group: "images",
      of: [defineArrayMember({ type: "galleryImage" })],
      options: { layout: "grid" },
    }),
    defineField({
      name: "projectType",
      title: "Type of Project",
      description: "For example: Bridge, Road, Dam, Residential Building.",
      type: "string",
      group: "technical",
    }),
    defineField({
      name: "buildingType",
      title: "Type of Building (if it is a building)",
      description: "For example: Apartment, Hospital, School, Office.",
      type: "string",
      group: "technical",
    }),
    defineField({
      name: "constructionType",
      title: "Type of Construction",
      description: "For example: New construction, Renovation, Extension.",
      type: "string",
      group: "technical",
    }),
    defineField({
      name: "structuralSystem",
      title: "Structural System",
      description: "For example: RCC frame, Steel frame, Load-bearing masonry.",
      type: "string",
      group: "technical",
    }),
    defineField({
      name: "floors",
      title: "Number of Floors",
      type: "number",
      group: "technical",
      validation: (rule) =>
        rule
          .integer()
          .min(0)
          .max(200)
          .error("Please enter a whole number of floors."),
    }),
    defineField({
      name: "builtUpArea",
      title: "Built-up Area",
      type: "areaMeasurement",
      group: "technical",
    }),
    defineField({
      name: "plotArea",
      title: "Plot Area",
      type: "areaMeasurement",
      group: "technical",
    }),
    stringList(
      "materials",
      "Materials Used",
      "Add one item each, e.g. “Reinforced concrete M30”.",
    ),
    stringList(
      "constructionMethods",
      "Construction Methods",
      "Add one item each, e.g. “Slip-form construction”.",
    ),
    stringList(
      "responsibilities",
      "Your Engineering Responsibilities",
      "Add one item for each thing you were responsible for.",
    ),
    stringList(
      "designChallenges",
      "Design Challenges",
      "Add one item for each major challenge, e.g. “Soft soil at the foundation level”.",
    ),
    stringList(
      "engineeringSolutions",
      "Engineering Solutions",
      "Add one item for each solution you applied to the challenges above.",
    ),
    stringList(
      "toolsUsed",
      "Software & Tools Used",
      "Add one item each, e.g. “ETABS”, “AutoCAD”, “Revit”.",
    ),
    defineField({
      name: "specifications",
      title: "Technical Specifications",
      description: "Add any measurable details, e.g. Span length: 45 m.",
      type: "array",
      group: "technical",
      of: [defineArrayMember({ type: "technicalSpecification" })],
    }),
    defineField({
      name: "model",
      title: "3D Building Model",
      description:
        "Optional. Visitors can rotate and zoom the model. Advanced features (floor selection, exploded view) only work when the model file has been prepared with separate parts.",
      type: "threeDModel",
      group: "model",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "completionYearDesc",
      by: [{ field: "completionYear", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "location", media: "coverImage" },
  },
});
