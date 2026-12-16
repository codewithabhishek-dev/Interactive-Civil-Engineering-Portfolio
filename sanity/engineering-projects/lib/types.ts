import type { PortableTextBlock } from "sanity";

export interface SanityImageWithAlt {
  asset: { _ref: string; _type: "reference" };
  alt: string;
  hotspot?: { x: number; y: number; width: number; height: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface GalleryImage extends SanityImageWithAlt {
  _key: string;
  caption?: string;
}

export interface SocialLink {
  _key: string;
  platform: string;
  url: string;
}

export interface Profile {
  fullName: string;
  professionalTitle: string;
  designation?: string;
  engineeringApproach?: string;
  achievements?: string[];
  certifications?: string[];
  shortIntroduction: string;
  biography?: PortableTextBlock[];
  photo?: SanityImageWithAlt;
  location?: string;
  yearsOfExperience?: number;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  otherSocialLinks?: SocialLink[];
  resumeUrl?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline?: string;
  logo?: SanityImageWithAlt;
  faviconUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  socialImage?: SanityImageWithAlt;
  footerDescription?: string;
  copyrightText?: string;
}

export interface ProjectCategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: SanityImageWithAlt;
  displayOrder?: number;
}

export type ProjectStatus = "completed" | "in-progress" | "planned";

export interface ProjectCard {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  featured: boolean;
  status: ProjectStatus;
  completionYear?: number;
  location?: string;
  coverImage: SanityImageWithAlt;
  thumbnail?: SanityImageWithAlt;
  category: { name: string; slug: string };
}

export interface Area {
  value?: number;
  unit?: "sqm" | "sqft";
}

export interface ProjectModel {
  enabled: boolean;
  fileUrl?: string;
  previewImage?: SanityImageWithAlt;
  description?: string;
  autoRotate: boolean;
  floorSelection: boolean;
  explodedView: boolean;
  capabilityNotes?: string;
}

export interface ProjectDetail extends ProjectCard {
  fullDescription?: PortableTextBlock[];
  gallery?: GalleryImage[];
  projectType?: string;
  buildingType?: string;
  constructionType?: string;
  structuralSystem?: string;
  floors?: number;
  builtUpArea?: Area;
  plotArea?: Area;
  materials?: string[];
  constructionMethods?: string[];
  responsibilities?: string[];
  designChallenges?: string[];
  engineeringSolutions?: string[];
  toolsUsed?: string[];
  specifications?: { _key: string; label: string; value: string }[];
  model?: ProjectModel;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startYear?: number;
  endYear?: number;
  currentlyStudying: boolean;
  location?: string;
  description?: string;
  logo?: SanityImageWithAlt;
}

export interface Experience {
  _id: string;
  company: string;
  jobTitle: string;
  employmentType?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  currentlyWorking: boolean;
  responsibilities?: string[];
  description?: string;
}

export interface Expertise {
  _id: string;
  name: string;
  category?: string;
  proficiency?: "familiar" | "proficient" | "expert";
  description?: string;
  icon?: SanityImageWithAlt;
  displayOrder?: number;
}
