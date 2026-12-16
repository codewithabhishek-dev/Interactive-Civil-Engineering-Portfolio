import type { SchemaTypeDefinition } from "sanity";
import { education } from "./documents/education";
import { experience } from "./documents/experience";
import { expertise } from "./documents/expertise";
import { profile } from "./documents/profile";
import { project } from "./documents/project";
import { projectCategory } from "./documents/projectCategory";
import { siteSettings } from "./documents/siteSettings";
import { accessibleImage } from "./objects/accessibleImage";
import { areaMeasurement } from "./objects/areaMeasurement";
import { galleryImage } from "./objects/galleryImage";
import { socialLink } from "./objects/socialLink";
import { technicalSpecification } from "./objects/technicalSpecification";
import { threeDModel } from "./objects/threeDModel";

export const singletonTypes: string[] = [profile.name, siteSettings.name];

export const schemaTypes: SchemaTypeDefinition[] = [
  profile,
  siteSettings,
  project,
  projectCategory,
  education,
  experience,
  expertise,
  accessibleImage,
  areaMeasurement,
  galleryImage,
  socialLink,
  technicalSpecification,
  threeDModel,
];
