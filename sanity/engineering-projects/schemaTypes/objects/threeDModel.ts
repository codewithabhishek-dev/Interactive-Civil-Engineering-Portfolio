import { defineField, defineType } from "sanity";

export const threeDModel = defineType({
  name: "threeDModel",
  title: "3D Building Model",
  type: "object",
  fields: [
    defineField({
      name: "enabled",
      title: "Show the 3D Viewer on This Project",
      description: "Turn this on once a model has been uploaded.",
      type: "boolean",
      initialValue: false,
      validation: (rule) =>
        rule.custom((enabled, context) => {
          const model = context.parent as { file?: unknown } | undefined;
          return enabled && !model?.file
            ? "Upload a 3D model file first, or turn this switch off."
            : true;
        }),
    }),
    defineField({
      name: "file",
      title: "Upload Your 3D Building Model",
      description:
        "Use a .glb file. A GLB is a single self-contained file, so everything (textures included) is in one place. " +
        "A .gltf file also works, but its texture and resource files must be uploaded as well, which is harder; prefer GLB. " +
        "Smaller files load faster for visitors, so export with compression where you can. " +
        "Your Sanity plan sets the maximum upload size; check it in Sanity Manage if an upload is rejected.",
      type: "file",
      options: { accept: ".glb,.gltf,model/gltf-binary,model/gltf+json" },
      validation: (rule) =>
        rule.custom((file: { asset?: { _ref?: string } } | undefined) => {
          if (!file?.asset?._ref) return true;
          // Sanity file asset ids end with the extension, e.g. file-abc123-glb.
          return /-(glb|gltf)$/.test(file.asset._ref)
            ? true
            : "Please upload a .glb (recommended) or .gltf file.";
        }),
    }),
    defineField({
      name: "previewImage",
      title: "Model Preview Picture",
      description:
        "A picture (screenshot or render) of the model. It is shown while the 3D model loads, and for visitors whose device cannot show 3D.",
      type: "accessibleImage",
    }),
    defineField({
      name: "description",
      title: "About This Model (optional)",
      description:
        "Explain what the model shows, e.g. “Structural frame of Block A, without finishes”.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "autoRotate",
      title: "Rotate the Model Automatically",
      description:
        "The model slowly turns by itself until the visitor interacts with it.",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "floorSelection",
      title: "Allow Visitors to Select Floors",
      description:
        "Only turn this on if each floor is a separate part inside the 3D file. A single merged model cannot support this, and the website will not fake it.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "explodedView",
      title: "Allow Exploded View (pull the parts apart)",
      description:
        "Only turn this on if the structural parts (slabs, columns, walls, etc.) are separate, named parts in the 3D file. A single merged model cannot support this, and the website will not fake it.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "capabilityNotes",
      title: "Notes for the Developer (optional)",
      description:
        "Explain how the model is organised, e.g. “Floors are named Floor_01 … Floor_12”. This helps the interactive features work correctly.",
      type: "text",
      rows: 3,
    }),
  ],
});
