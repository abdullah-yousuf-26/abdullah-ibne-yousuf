// Everything you see on the site lives here. Replace the placeholders with your own details.
export const profile = {
  name: "Abdullah Ibne Yousuf",
  initials: "YN",
  role: "Full Stack Web Developer",
  photo: "/me.png", // put your photo at public/me.png
  tagline: "I turn ideas into fast, accessible products, from the interface people touch to the API behind it.",
  email: "yousuf.sohan26@gamil.com",
  github: "https://github.com/abdullah-yousuf-26/abdullah_yousuf.git",
  linkedin: "www.linkedin.com/in/abdullah-ibne-yousuf-067992279",
  facebook: "https://facebook.com/your-username",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const about = {
  statement:
    "I’m a full stack developer who enjoys turning rough ideas into fast, accessible products. I care about clean interfaces, dependable back ends, and the small details people feel but rarely notice. Right now I’m building projects, learning in public, and looking for my first team to grow with.",
  facts: [
    { k: "Focus", v: "Full stack web development" },
    { k: "Education", v: "Add your degree and institute" },
    { k: "Languages", v: "English, add more" },
    { k: "Open to", v: "Junior roles, internships, freelance" },
  ],
  now: [
    "Building a full stack project with Next.js and PostgreSQL",
    "Learning testing and system design",
    "Writing about what I learn along the way",
  ],
  timeline: [
    { year: "2023", title: "Started learning web development", text: "Replace with your own story." },
    { year: "2024", title: "Built my first full stack project", text: "What it did and what you learned." },
    { year: "2025", title: "Now: sharpening my skills", text: "Courses, open source, freelance work." },
  ],
};

// Logos are PNG files in public/logos/. Replace each placeholder with your own file of the same name.
const L = (file: string) => `/logos/${file}.png`;

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "Next.js", logo: L("nextjs") },
      { name: "React", logo: L("react") },
      { name: "TypeScript", logo: L("typescript") },
      { name: "Tailwind CSS", logo: L("tailwindcss") },
      { name: "CSS3", logo: L("css") },
      { name: "HTML5", logo: L("html") },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", logo: L("nodejs") },
      { name: "Express", logo: L("express") },
      { name: "PostgreSQL", logo: L("postgresql") },
      { name: "MongoDB", logo: L("mongodb") },
    ],
  },
  {
    title: "Workflow",
    items: [
      { name: "Git", logo: L("git") },
      { name: "GitHub", logo: L("github") },
      { name: "Docker", logo: L("docker") },
      { name: "Vercel", logo: L("vercel") },
      { name: "Figma", logo: L("figma") },
    ],
  },
];

export const marquee = skillGroups.flatMap((g) => g.items);

export const projects = [
  {
    title: "TouchPad Consultancy (Business Website)",
    blurb: "A multi-page site for a research, MEAL and advisory consultancy. It has eight service pages, team profiles, about, career, blog and contact pages, and a contact form that sends email. It also includes SEO files (sitemap and robots), a WhatsApp button, a share button and animated, scroll-driven visuals.",
    image: "/projects/touchpad.png", 
    tags: ["Next.js (App Router)", "TypeScript", "Tailwind CSS v4","Three.js (animated background)","GSAP","Framer Motion","Lucide React"],
    live: "https://www.touchpadconsultancy.com",
    repo: "#",
  },
  {
    title: "JUPITAR STUDIO",
    blurb: "A modern studio rental platform designed to help creators discover and explore professional spaces for photography, podcasting, music production, and other creative projects.",
    image: "/projects/jupitar.png",
    tags: ["Next.js 16", "React", "TypeScript","Tailwind CSS","Node.js","MongoDB","REST API"],
    live: "https://jupitar-studio-client.vercel.app/",
    repo: "#",
  },
  {
    title: "Sporsho (full stack e-commerce)",
    blurb: "A beauty store with a separate Next.js storefront and Express API. Customers browse by category (Makeup, Skincare, Haircare, Fragrance), pick shades, use a cart drawer, check out with a shipping address and view their orders. Admins manage products, upload images, update user roles, mark orders delivered and see charts in an admin dashboard.",
    image: "/projects/cosmetics-shop.png",
    tags: ["Next.js", "MongoDB", "React","Tailwind CSS","Framer Motion","Lenis","Recharts","Node.js","Express","JWT and bcrypt auth","Cloudinary uploads"],
    live: "#",
    repo: "#",
  },

    {
    title: "BazarDor (market price tracker)",
    blurb: "Compares daily retail and wholesale prices of essentials across Bangladesh's divisions. It has a live price ticker with up and down changes, category filtering, numeric sorting, and min, max and average prices per product with a division-wise comparison table. Product details are behind sign-in, and users get a profile page.",
    image: "/projects/bazar-dor.png",
    tags: ["Next.js", "MongoDB Atlas", "Better Auth","Tailwind CSS","React Hot Toast","Lucide React"],
    live: "https://bazar-dor-chi-tawny.vercel.app",
    repo: "https://github.com/abdullah-yousuf-26/bazar-dor.git",
  },

      {
    title: "FitLog (workout planner)",
    blurb: "A dark UI with a lime accent where you browse 12 exercises from an API and open detail pages with specs and steps. You can add workouts to today's plan or save them for later. The plan page shows live totals for exercises, minutes and calories.",
    image: "/projects/fit-log.png",
    tags: ["Next.js", "MongoDB Atlas", "Better Auth","Tailwind CSS","React Hot Toast","React Context","React Icons"],
    live: "https://fit-log-alpha-sand.vercel.app",
    repo: "https://github.com/abdullah-yousuf-26/fit-log.git",
  },

];
