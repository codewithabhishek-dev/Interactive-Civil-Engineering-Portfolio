import { BookIcon } from "@sanity/icons/Book";
import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { CaseIcon } from "@sanity/icons/Case";
import { CogIcon } from "@sanity/icons/Cog";
import { ProjectsIcon } from "@sanity/icons/Projects";
import { TagIcon } from "@sanity/icons/Tag";
import { UserIcon } from "@sanity/icons/User";
import type { ComponentType } from "react";
import type { StructureResolver } from "sanity/structure";

const singleton = (
  S: Parameters<StructureResolver>[0],
  type: string,
  title: string,
  icon: ComponentType,
) =>
  S.listItem()
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Portfolio")
    .items([
      singleton(S, "profile", "Profile", UserIcon),
      S.divider(),
      S.documentTypeListItem("project").title("Projects").icon(ProjectsIcon),
      S.documentTypeListItem("projectCategory")
        .title("Project Categories")
        .icon(TagIcon),
      S.divider(),
      S.documentTypeListItem("education").title("Education").icon(BookIcon),
      S.documentTypeListItem("experience").title("Experience").icon(CaseIcon),
      S.documentTypeListItem("expertise")
        .title("Expertise")
        .icon(BulbOutlineIcon),
      S.divider(),
      singleton(S, "siteSettings", "Website Settings", CogIcon),
    ]);
