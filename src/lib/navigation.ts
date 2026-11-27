import type { SiteContent } from "@/content/site";

export type NavItem = {
  id: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "beyond", label: "Beyond Technology" },
  { id: "contact", label: "Contact" },
];

export function navHref(id: string, pathname: string): string {
  return pathname === "/" ? `#${id}` : `/#${id}`;
}

export type CommandItem = {
  label: string;
  description?: string;
  href: string;
  group: string;
};

export function buildCommandItems(content: SiteContent): CommandItem[] {
  const navigate: CommandItem[] = navItems.map((item) => ({
    label: item.label,
    description: `Jump to ${item.label.toLowerCase()}`,
    href: `/#${item.id}`,
    group: "Navigate",
  }));

  const projects: CommandItem[] = content.projects.map((project) => ({
    label: project.name,
    description: `${project.category} · ${project.status}`,
    href: `/projects/${project.slug}`,
    group: "Projects",
  }));

  const research: CommandItem[] = content.research.map((entry) => ({
    label: entry.title,
    description: entry.category,
    href: `/research/${entry.slug}`,
    group: "Research",
  }));

  const posts: CommandItem[] = content.posts.map((post) => ({
    label: post.title,
    description: post.category,
    href: `/blog/${post.slug}`,
    group: "Journal",
  }));

  const pages: CommandItem[] = [
    {
      label: "All projects",
      description: "Browse the project universe",
      href: "/projects",
      group: "Pages",
    },
    {
      label: "Research lab",
      description: "Notes and experiments",
      href: "/research",
      group: "Pages",
    },
    {
      label: "Journal",
      description: "Articles and field notes",
      href: "/blog",
      group: "Pages",
    },
    {
      label: "Ask the portfolio",
      description: "Open the verified-content assistant",
      href: "#assistant",
      group: "Pages",
    },
  ];

  return [...navigate, ...projects, ...research, ...posts, ...pages];
}