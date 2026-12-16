export interface NavItem {
  label: string;
  /** Section id on the single-page home route. */
  id: string;
  href: string;
}

const item = (label: string, id: string): NavItem => ({
  label,
  id,
  href: `/#${id}`,
});

/** Order matches the order of the sections on the home page. */
export const navItems: NavItem[] = [
  item("Home", "home"),
  item("Projects", "projects"),
  item("About", "about"),
  item("Expertise", "expertise"),
  item("Experience", "experience"),
  item("Contact", "contact"),
];
