import { defineQuery } from "next-sanity";

const projectCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  "featured": coalesce(featured, false),
  "status": coalesce(status, "completed"),
  completionYear,
  location,
  coverImage,
  thumbnail,
  "category": category->{ name, "slug": slug.current }
`;

export const profileQuery = defineQuery(/* groq */ `
  *[_type == "profile" && _id == "profile"][0]{
    ...,
    "resumeUrl": resume.asset->url
  }
`);

export const siteSettingsQuery = defineQuery(/* groq */ `
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    ...,
    "faviconUrl": favicon.asset->url
  }
`);

export const projectsQuery = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)] | order(coalesce(completionYear, 0) desc, _createdAt desc){
    ${projectCardFields}
  }
`);

export const featuredProjectsQuery = defineQuery(/* groq */ `
  *[_type == "project" && featured == true && defined(slug.current)] | order(coalesce(completionYear, 0) desc, _createdAt desc){
    ${projectCardFields}
  }
`);

export const projectBySlugQuery = defineQuery(/* groq */ `
  *[_type == "project" && slug.current == $slug][0]{
    ${projectCardFields},
    fullDescription,
    gallery,
    projectType,
    buildingType,
    constructionType,
    structuralSystem,
    floors,
    builtUpArea,
    plotArea,
    materials,
    constructionMethods,
    responsibilities,
    designChallenges,
    engineeringSolutions,
    toolsUsed,
    specifications,
    "model": model{
      "enabled": coalesce(enabled, false) && defined(file.asset),
      "fileUrl": file.asset->url,
      previewImage,
      description,
      "autoRotate": coalesce(autoRotate, true),
      "floorSelection": coalesce(floorSelection, false),
      "explodedView": coalesce(explodedView, false),
      capabilityNotes
    }
  }
`);

export const projectSlugsQuery = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)].slug.current
`);

export const categoriesQuery = defineQuery(/* groq */ `
  *[_type == "projectCategory" && defined(slug.current)] | order(coalesce(displayOrder, 9999) asc, name asc){
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    displayOrder
  }
`);

export const educationQuery = defineQuery(/* groq */ `
  *[_type == "education"] | order(coalesce(startYear, 0) desc){
    ...,
    "currentlyStudying": coalesce(currentlyStudying, false)
  }
`);

export const experienceQuery = defineQuery(/* groq */ `
  *[_type == "experience"] | order(startDate desc){
    ...,
    "currentlyWorking": coalesce(currentlyWorking, false)
  }
`);

export const expertiseQuery = defineQuery(/* groq */ `
  *[_type == "expertise"] | order(coalesce(displayOrder, 9999) asc, name asc)
`);
