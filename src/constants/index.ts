import { Github, Linkedin, Instagram } from "lucide-react";

export const SOCIAL_LINKS = [
  { icon: Github, href: "https://github.com/itzneel05", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/neel-ijner/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/_itzneel", label: "Instagram" },
] as const;

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const SECTIONS = ["hero", "about", "skills", "projects", "contact"] as const;
export const NAME = "Neel Ijner";

export const EMAIL = "neelijner05@gmail.com";

export const MOBILE_BREAKPOINT = 768;
