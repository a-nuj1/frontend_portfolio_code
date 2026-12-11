export type Skill = { name: string; icon?: string; tone?: "mustard" | "cobalt" };
export type SkillGroup = { title: string; span: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", span: "lg:col-span-5", skills: [
    { name: "JavaScript", icon: "siJavascript", tone: "mustard" },
    { name: "TypeScript", icon: "siTypescript" },
    { name: "SQL", icon: "siPostgresql" },
    { name: "HTML5", icon: "siHtml5" },
    { name: "CSS3", icon: "siCss" },
  ]},
  { title: "Frontend", span: "lg:col-span-4", skills: [
    { name: "React", icon: "siReact" },
    { name: "Next.js", icon: "siNextdotjs", tone: "cobalt" },
    { name: "Redux", icon: "siRedux" },
    { name: "Tailwind CSS", icon: "siTailwindcss" },
  ]},
  { title: "Mobile", span: "lg:col-span-3", skills: [
    { name: "React Native", icon: "siReact" },
    { name: "NativeWind", icon: "siTailwindcss" },
  ]},
  { title: "Backend", span: "lg:col-span-7", skills: [
    { name: "Node.js", icon: "siNodedotjs", tone: "mustard" },
    { name: "Express", icon: "siExpress" },
    { name: "REST APIs" },
    { name: "Socket.io", icon: "siSocketdotio" },
    { name: "JWT Auth", icon: "siJsonwebtokens" },
  ]},
  { title: "Databases", span: "lg:col-span-5", skills: [
    { name: "MongoDB", icon: "siMongodb" },
    { name: "PostgreSQL", icon: "siPostgresql", tone: "cobalt" },
    { name: "Mongoose", icon: "siMongoose" },
  ]},
  { title: "DevOps & Cloud", span: "lg:col-span-7", skills: [
    { name: "Docker", icon: "siDocker", tone: "cobalt" },
    { name: "CI/CD", icon: "siGithubactions" },
    { name: "AWS", tone: "mustard" },
    { name: "Linux", icon: "siLinux" },
    { name: "Nginx", icon: "siNginx" },
  ]},
  { title: "Tools", span: "lg:col-span-5", skills: [
    { name: "Git", icon: "siGit" },
    { name: "GitHub", icon: "siGithub" },
    { name: "Postman", icon: "siPostman" },
    { name: "VS Code" },
  ]},
];

export const skillCount = skillGroups.reduce((n, g) => n + g.skills.length, 0);
export const skillChips = ["MERN stack", "Production deployments", "Mobile-responsive, every build"];
