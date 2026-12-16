import { createClient } from "next-sanity";
import { sanityEnvironment } from "../env";

export const client = createClient({
  projectId: sanityEnvironment.projectId,
  dataset: sanityEnvironment.dataset,
  apiVersion: sanityEnvironment.apiVersion,
  useCdn: true,
  perspective: "published",
});
