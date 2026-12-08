import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
}

export interface HeaderData {
  logo: string;
  logo_text: string;
  welcome: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  socials: LinkType[];
  links: LinkType[];
  button_text: string;
  button_href: string;
  menu_open: string;
  menu_close: string;
}

export interface FooterContact {
  icon: string;
  title: string;
  lines: string[];
  href?: string;
}

export interface FooterData {
  logo: string;
  logo_text: string;
  socials: LinkType[];
  links_title: string;
  links: LinkType[];
  contact_title: string;
  contact_href: string;
  contacts: FooterContact[];
  copyright: string;
  powered_by: LinkType;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_line: string;
  title_rest: string;
  title_accent: string;
  paragraphs: string[];
  button_text: string;
  button_href: string;
  image_small: string;
  image_small_alt: string;
  image_large: string;
  image_large_alt: string;
}

export interface ShowcaseSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_line: string;
  title_accent: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
  brands: { name: string; image: string }[];
  prev_label: string;
  next_label: string;
  stats: { image: string; value: string; label: string }[];
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  prev_label: string;
  next_label: string;
  items: { title: string; image: string; icon: string }[];
}

export interface DirectorSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  quote: string;
  name: string;
  role: string;
  image: string;
  image_alt: string;
}

export interface CaseStudiesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  prev_label: string;
  next_label: string;
  items: { image: string; alt: string }[];
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  image: string;
  image_alt: string;
  items: { quote: string; name: string; role: string; image: string }[];
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  name_placeholder: string;
  email_placeholder: string;
  phone_placeholder: string;
  service_placeholder: string;
  services: string[];
  message_placeholder: string;
  submit_button: string;
  success_title: string;
  success_message: string;
  image: string;
  image_alt: string;
}

export const siteJson = data;
export const common = data.common;
export const template = data.categories.Showroom.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
