/* =========================================================
   TEMPLATE CONTENT (placeholders)
   To personalise: copy this file to src/content.js and edit it.
   content.js is gitignored, so your real details stay private.

   Image names (put files in src/assets/):
     profile.jpeg                              -> portrait
     projects/<project-id>-system.png          -> left image in a project card
     projects/<project-id>-result.png          -> right image in a project card
     publication/system-model.png              -> paper figure
     photos/*.jpg                              -> "Lens" gallery
     ncc/*.jpg                                 -> conference gallery
   ========================================================= */

export const PROFILE = {
  name: "Your Name",
  initials: "YN",
  degree: "Your Degree",
  university: "Your University",
  location: "City, Country",
  email: "you@example.com",
  eyebrow: ["YOUR FIELD", "YOUR UNIVERSITY"],
  heroTitle: {
    line1: "A short headline",
    emphasis: "about",
    rest: " your",
    line3: "work and interests.",
  },
  bottomLeft: "CITY, COUNTRY",
  bottomRight: "DEGREE · CLASS OF YEAR",
  links: {
    scholar: "https://scholar.google.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  tagline: "Your tagline.",
  description:
    "One or two sentences introducing your research interests and what you like building.",
};

export const categories = ["Category One", "Category Two", "Category Three"];

/* The `id` decides the image names, e.g. project-one-system.png */
export const projects = [
  {
    id: "medical-ai",
    number: "01",
    category: "Category One",
    title: "Project One",
    subtitle: "Domain · Context",
    description:
      "Describe the problem, your approach, and the outcome in two or three sentences.",
    stack: ["Tool A", "Tool B", "Tool C"],
    period: "2026",
    featured: true,
    systemMatch: [],
    resultMatch: [],
  },
  {
    id: "crocodile-reid",
    number: "02",
    category: "Category One",
    title: "Project Two",
    subtitle: "Domain · Context",
    description: "Describe the problem, your approach, and the outcome.",
    stack: ["Tool A", "Tool B"],
    period: "2026",
    featured: true,
    systemMatch: [],
    resultMatch: [],
  },
  {
    id: "dwt",
    number: "03",
    category: "Category Two",
    title: "Project Three",
    subtitle: "Domain · Context",
    description: "Describe the problem, your approach, and the outcome.",
    stack: ["Tool A", "Tool B"],
    period: "2025",
    featured: true,
    systemMatch: [],
    resultMatch: [],
  },
  {
    id: "forever-vm",
    number: "04",
    category: "Category Three",
    title: "Project Four",
    subtitle: "Domain · Context",
    description: "Describe the problem, your approach, and the outcome.",
    stack: ["Tool A", "Tool B"],
    period: "2026",
    featured: true,
    systemMatch: [],
    resultMatch: [],
  },
  {
    id: "monte-carlo",
    number: "05",
    category: "Category Two",
    title: "Project Five",
    subtitle: "Domain · Context",
    description: "Describe the problem, your approach, and the outcome.",
    stack: ["Tool A"],
    period: "2025",
    featured: false,
    systemMatch: [],
    resultMatch: [],
  },
  {
    id: "fsm",
    number: "06",
    category: "Category Three",
    title: "Project Six",
    subtitle: "Domain · Context",
    description: "Describe the problem, your approach, and the outcome.",
    stack: ["Tool A", "Tool B"],
    period: "2024",
    featured: false,
    systemMatch: [],
    resultMatch: [],
  },
];

export const milestones = [
  {
    period: "Year",
    date: "Stage",
    title: "Milestone title",
    highlights: ["Highlight one", "Highlight two", "Highlight three"],
  },
  {
    period: "Year",
    date: "Stage",
    title: "Milestone title",
    highlights: ["Highlight one", "Highlight two", "Highlight three"],
  },
  {
    period: "Year",
    date: "Planned",
    title: "Milestone title",
    highlights: ["Highlight one", "Highlight two"],
    planned: true,
  },
];

export const experiences = [
  {
    number: "01",
    title: "Organisation or Lab",
    role: "Your role",
    period: "Year",
    description: "A sentence or two about what you did and learned.",
  },
  {
    number: "02",
    title: "Organisation or Lab",
    role: "Your role",
    period: "Year",
    description: "A sentence or two about what you did and learned.",
  },
];

export const PUBLICATION = {
  heading: { line: "Your", emphasis: "research." },
  blurb: "A short note introducing your featured publication.",
  topLeft: "FIELD · VENUE YEAR",
  status: "STATUS",
  title: "Title of your featured paper",
  authors: "Author One, Author Two, Author Three",
  venue: "Conference or journal name · Location",
  context: "Explain the problem setting and why it matters.",
  method: "Summarise your approach in two or three sentences.",
  figureTag: "KEYWORD · KEYWORD",
  figureCaption: "System model figure from the paper.",
  resultsHeading: ["REPORTED RESULT", "METRIC"],
  results: [
    { value: "+0%", label: "over baseline A" },
    { value: "+0%", label: "over baseline B" },
    { value: "+0%", label: "over baseline C" },
  ],
  bottom: [
    { label: "RESEARCH GROUP", text: "Lab · University" },
    { label: "VENUE", text: "Conference · Location" },
    { label: "STATUS", text: "Accepted / Published" },
  ],
  conference: { name: "Conference name", place: "Location · Presentation" },
  referencesNote: "Background references informing the research context.",
};

export const passReferences = [
  {
    number: "01",
    title: "Reference title",
    authors: "Authors",
    venue: "Venue, year.",
    url: "https://example.com",
  },
  {
    number: "02",
    title: "Reference title",
    authors: "Authors",
    venue: "Venue, year.",
    url: "https://example.com",
  },
];

export const beyond = [
  { title: "Interest one", text: "A line about it." },
  { title: "Interest two", text: "A line about it." },
  { title: "Interest three", text: "A line about it." },
];
