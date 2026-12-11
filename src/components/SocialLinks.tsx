import { siGithub, siGmail, siLeetcode } from "simple-icons";
import { site } from "@/data/site";

type Social = { label: string; href: string; external: boolean; icon: React.ReactNode };

const brand = (path: string) => (
  <svg suppressHydrationWarning aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d={path} /></svg>
);

const socials: Social[] = [
  {
    label: "LinkedIn", href: site.linkedin, external: true,
    icon: (
      <svg suppressHydrationWarning aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
        <path d="M3.5 9h4v12h-4zM5.5 3a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM10 9h3.8v1.7c.6-1.1 2-2 3.9-2 3.7 0 4.3 2.4 4.3 5.5V21h-4v-5.8c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3V21h-4z" />
      </svg>
    ),
  },
  { label: "GitHub", href: site.github, external: true, icon: brand(siGithub.path) },
  { label: "LeetCode", href: site.leetcode, external: true, icon: brand(siLeetcode.path) },
  { label: "Email", href: `mailto:${site.email}`, external: false, icon: brand(siGmail.path) },
];

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-3" aria-label="Find me online">
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href} aria-label={s.label} title={s.label}
            {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="key !size-11 !p-0"
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
