"use client";

import { sanityEnvironment } from "./env";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes, singletonTypes } from "./schemaTypes";
import { structure } from "./structure";

const config = defineConfig({
  basePath: "/studio",
  title: "Portfolio Content",
  projectId: sanityEnvironment.projectId,
  dataset: sanityEnvironment.dataset,
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Singletons are opened from the sidebar, never created from the "+" menu.
    templates: (templates) =>
      templates.filter(
        ({ schemaType }) => !singletonTypes.includes(schemaType),
      ),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.includes(schemaType)
        ? actions.filter(
            ({ action }) =>
              action && !["delete", "duplicate", "unpublish"].includes(action),
          )
        : actions,
  },
});

export default config;
