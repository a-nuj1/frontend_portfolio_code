export type Project = {
  slug: string;
  name: string;
  role: string;
  /** How the work was done: company client project, freelance, personal, internal tool. */
  context: string;
  description: string;
  /** Only technologies named in the original copy. */
  stack: string[];
  url?: string;
  ctaLabel: string;
  live: boolean;
  /** Defaults to /projects/<slug>.webp. Set only to override. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "the-mystic-healers",
    name: "The Mystic Healers",
    role: "Full-stack build & optimization",
    context: "Company client project · Solo developer",
    description:
      "Spiritual services booking platform. I owned it end to end for the client as the only developer: UI, backend APIs, deployment. Cut load times and improved the user journey by 60% through API caching and reduced redundant calls, and added a WhatsApp OTP login flow so users can sign in without passwords.",
    stack: [],
    url: "https://themystichealers.com/",
    ctaLabel: "Visit site",
    live: true,
  },
  {
    slug: "jk-executive-chauffeurs",
    name: "JK Executive Chauffeurs",
    role: "Booking platform, UK market",
    context: "Company client project · Solo developer",
    description:
      "Premium chauffeur booking platform for the UK market. Built from the ground up as the sole developer: dynamic vehicle pricing logic, a booking flow customers can finish in a few steps, and a scalable Express/MongoDB backend, taken all the way to production.",
    stack: ["Express", "MongoDB"],
    url: "https://jkexecutivechauffeurs.com/",
    ctaLabel: "Visit site",
    live: true,
  },
  {
    slug: "senzo",
    name: "Senzo",
    role: "Tiles adhesive brand site",
    context: "Company client project · Solo developer",
    description:
      "Brand website for a tiles adhesive company. Designed and built end to end as the only developer, from UI and responsive layouts to production deployment. It presents the product range clearly and loads fast on phones, where most visitors arrive.",
    stack: [],
    url: "https://senzo.co.in/",
    ctaLabel: "Visit site",
    live: true,
  },
  {
    slug: "geogres-adhesives",
    name: "Geogres Adhesives",
    role: "Tiles adhesive brand site",
    context: "Company client project · Solo developer",
    description:
      "Brand website for a tiles adhesive business, built solo to the same standard as Senzo: clean, fast, and easy for customers to navigate. I handled the design, the build and the deployment, and kept it simple for the client to maintain.",
    stack: [],
    url: "https://geogresadhesives.in/",
    ctaLabel: "Visit site",
    live: true,
  },
  {
    slug: "matka-trails",
    name: "Matka Trails",
    role: "Independent freelance project",
    context: "Freelance project",
    description:
      "Group weekend-trip booking platform for corporate travelers. A freelance project that I conceived, built and deployed entirely on my own, from the domain and frontend to the backend and the booking flow.",
    stack: [],
    url: "https://matkatrails.com/",
    ctaLabel: "Visit site",
    live: true,
  },
  {
    slug: "jira-internal",
    context: "Company internal tool",
    name: "Jira Internal Tool",
    role: "Internal work-tracking dashboard",
    description:
      "Worked on the company's internal tools at Inquisitive Digital. This work dashboard gives the team one place to sign in, see their work and track tasks, with separate access for administrators.",
    stack: [],
    ctaLabel: "Ask for demo",
    live: false,
  },
  {
    slug: "crm-internal",
    context: "Company internal tool",
    name: "CRM Internal Tool",
    role: "Sales management & pipeline CRM",
    description:
      "Worked on the company's internal tools at Inquisitive Digital. A CRM for sales management and pipeline acceleration, where teams create a workspace, manage leads, and sign in with role-based secure access.",
    stack: [],
    ctaLabel: "Ask for demo",
    live: false,
  },
  {
    slug: "codecompete",
    name: "CodeCompete",
    role: "Coding competition platform",
    context: "Personal project",
    description:
      "Coding competition platform with live contests, private groups and real-time rankings. Questions are distributed randomly for fairness, and there is also a practice mode and a discussion forum so people can learn between contests.",
    stack: [],
    ctaLabel: "Ask for demo",
    live: false,
  },
  {
    slug: "baatcheet-chatspace",
    name: "BaatCheet — ChatSpace",
    role: "Real-time messaging app",
    context: "Personal project",
    description:
      "Real-time chat app with group management and live notifications. Built on Socket.io with a Redux-driven frontend so messages, presence and notifications stay in sync across users without refreshing.",
    stack: ["Socket.io", "Redux"],
    ctaLabel: "Ask for demo",
    live: false,
  },
];
