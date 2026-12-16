import { defineType } from "sanity";
import { altTextField } from "../fields";

export const accessibleImage = defineType({
  name: "accessibleImage",
  title: "Picture",
  type: "image",
  options: { hotspot: true },
  fields: [altTextField],
});
