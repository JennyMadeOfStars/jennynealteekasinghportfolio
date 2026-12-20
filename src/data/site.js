// Site-wide content for the Next.js redesign.
// Resume data still lives in experience.js, projects.js and certifications.js.
import projects from "./projects";

export const email = "jennysneal@gmail.com";

export const social = {
  github: "https://github.com/JennyMadeOfStars",
  linkedin: "https://www.linkedin.com/in/jennynealteekasingh",
};

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/resume", label: "Resume" },
  // { href: "/contact", label: "Contact" },
];

export const heroSkills = ["React", "Next.js", "Node.js", "Sitecore", "Drupal", "DevOps"];

// Display details for the cards on the home and Work pages, matched to
// projects.js by title. Image and link come from projects.js when it has them.
const cardDetails = {
  "Heart . Travel": {
    slug: "heart-travel",
    title: "Heart.Travel",
    tags: "Design · Build · Node.js admin",
    cats: ["Design & Build", "Node.js"],
    summary: "Vacations and events for singles, with a custom admin for events and articles.",
    alt: "Heart.travel homepage",
    href: "/work/heart-travel",
  },
  "Love One Yogi": {
    tags: "Design · React · SCSS",
    cats: ["Design & Build", "React"],
    summary: "A welcoming site for a yoga and dance fitness studio.",
    alt: "Love One Yogi homepage",
  },
  "RRB Dance & Talent": {
    tags: "Style guide · Design · React",
    cats: ["Design & Build", "React"],
    summary: "A studio and talent agency site with a full style guide and desktop and mobile designs.",
    alt: "RRB Dance and Talent homepage design",
    image: "/assets/images/rrbDanceTalent.jpg",
  },
};

export const workProjects = [
  ...projects.map((p) => {
    const d = cardDetails[p.title] || {};
    return {
      title: d.title || p.title,
      tags: d.tags || p.tech.join(" · "),
      cats: d.cats || [],
      summary: d.summary || p.description,
      image: p.image || d.image || "",
      alt: d.alt || p.title,
      href: d.href || p.link || "",
    };
  }),
  // {
  //   title: "[DEVOPS CASE STUDY]",
  //   tags: "PHP 8.3 · Pantheon · cPanel",
  //   cats: ["DevOps"],
  //   summary:
  //     "[e.g. upgrading a fleet of WordPress and Drupal sites to PHP 8.3, told without client names.]",
  //   image: "",
  //   alt: "",
  //   href: "",
  // },
];

export const workFilters = ["All", "Design & Build", "React", "Node.js", "DevOps"];

export const agencyBrands = [
  "Mercedes-Benz USA",
  "KFC Global, Australia & Japan",
  "Wegmans",
  "The North Face & VF brands",
  "Samsung",
  "ShopRite",
  "Wyndham Hotels & Resorts",
  "Special Olympics New Jersey",
];

export const services = [
  {
    name: "Front End",
    short: "Responsive, accessible interfaces with semantic markup and cross-browser support.",
    stack: "React · Next.js · TypeScript",
    blurb: "Fast, responsive, accessible interfaces that look exactly like the design.",
    includes: [
      "Custom websites and single page apps",
      "Design to code, including design systems",
      "Accessibility audits and fixes",
      "Performance and SEO improvements",
    ],
  },
  {
    name: "CMS",
    short: "Builds, content models and large content migrations.",
    stack: "Sitecore · Contentful · Drupal · WordPress",
    blurb: "Content your team can actually update, and migrations that don't lose anything along the way.",
    includes: [
      "Content modeling and component builds",
      "Moving content between platforms",
      "Drupal and WordPress upgrades",
      "Editor training and documentation",
    ],
  },
  {
    name: "Back End",
    short: "Admin areas, session-based authentication and the APIs behind the page.",
    stack: "Node.js · REST APIs",
    blurb: "The behind-the-scenes logic that makes a site do more than sit there.",
    includes: [
      "Custom admin areas and dashboards",
      "User accounts and session-based logins",
      "API integrations",
      "Forms, booking and event tools",
    ],
  },
  {
    name: "DevOps",
    longName: "DevOps & Care",
    short: "PHP upgrades, SSL, email authentication and security fixes.",
    stack: "Pantheon · cPanel · Git",
    blurb: "Keeping sites patched, secure and online, so you never have to think about it.",
    includes: [
      "PHP and platform upgrades",
      "SSL setup and renewals",
      "Email authentication (SPF, DKIM, DMARC)",
      "Security fixes and ongoing maintenance",
    ],
  },
];

export const skillGroups = [
  {
    name: "Front End",
    skills: ["HTML5", "CSS3", "SCSS", "JavaScript", "TypeScript", "React", "React Hooks", "Next.js", "React Native", "Redux", "jQuery", "Webpack"],
  },
  {
    name: "Back End & CMS",
    skills: ["Node.js", "REST APIs", "Python", "PHP", "MySQL", "Redis", "Contentful", "Sitecore", "AEM", "Payload CMS", "Drupal", "WordPress"],
  },
  {
    name: "DevOps & Tools",
    skills: ["Git", "Pantheon", "cPanel", "AWS", "SSL", "SPF / DKIM / DMARC", "Terminal", "Jira", "Confluence"],
  },
  {
    name: "Design",
    skills: ["Figma", "Sketch", "Photoshop", "Illustrator", "Wireframes", "Logo design", "Style guides"],
  },
];

// Set to e.g. "/assets/jenny-neal-teekasingh-resume.pdf" once the PDF is in
// public/assets, and the Resume page shows a Download PDF button.
export const resumePdf = null;

export const education = {
  school: "Moore College of Art & Design",
  detail: "Bachelor of 3D Fine Arts",
};
