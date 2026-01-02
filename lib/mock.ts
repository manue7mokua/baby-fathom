import {
  Home01Icon,
  Settings01Icon,
  Folder01Icon,
  CpuIcon,
  GlobalEditingIcon,
  PuzzleIcon,
} from "@hugeicons/core-free-icons";

export const user = {
  name: "Iman Mokua",
  email: "manue7codes@gmail.com",
  avatar: "/avatars/iman.jpg", // Placeholder
  handle: "manue7mokua",
};

export const workspaces = [
  {
    name: "Personal",
    id: "personal",
    type: "personal",
  },
  {
    name: "Work",
    id: "work",
    type: "team",
  },
];

export const navItems = [
  {
    title: "Home",
    url: "/",
    icon: Home01Icon,
    isActive: true,
  },
  {
    title: "Automations",
    url: "/automations",
    icon: CpuIcon,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: Folder01Icon,
  },
  {
    title: "Memory",
    url: "/memory",
    icon: GlobalEditingIcon, 
  },
  {
    title: "Environment",
    url: "/environment",
    icon: Settings01Icon,
  },
  {
    title: "Integrations",
    url: "/integrations",
    icon: PuzzleIcon,
  },
];

export const recentProjects = [
  {
    name: "baby-fathom",
    url: "/projects/baby-fathom",
  },
  {
    name: "portfolio-v2",
    url: "/projects/portfolio-v2",
  },
  {
    name: "marketing-site",
    url: "/projects/marketing-site",
  },
];

export const repos = [
  {
    owner: "manue7mokua",
    name: "baby-fathom",
    fullName: "manue7mokua/baby-fathom",
  },
  {
    owner: "manue7mokua",
    name: "iman-personal",
    fullName: "manue7mokua/iman-personal",
  },
  {
    owner: "clintonimaroof",
    name: "fathom-core",
    fullName: "clintonimaroof/fathom-core",
  },
];
