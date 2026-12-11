import {
  siCss, siDocker, siExpress, siGit, siGithub, siGithubactions, siHtml5, siJavascript, siJsonwebtokens,
  siLinux, siMongodb, siMongoose, siNextdotjs, siNginx, siNodedotjs, siPostgresql, siPostman, siReact,
  siRedux, siSocketdotio, siTailwindcss, siTypescript,
} from "simple-icons";

const icons: Record<string, { path: string; hex: string; title: string }> = {
  siCss, siDocker, siExpress, siGit, siGithub, siGithubactions, siHtml5, siJavascript, siJsonwebtokens,
  siLinux, siMongodb, siMongoose, siNextdotjs, siNginx, siNodedotjs, siPostgresql, siPostman, siReact,
  siRedux, siSocketdotio, siTailwindcss, siTypescript,
};

/** Brand logo when simple-icons has it; otherwise a clean monogram (e.g. AWS, VS Code, REST APIs). */
export default function SkillIcon({ icon, name }: { icon?: string; name: string }) {
  const found = icon ? icons[icon] : undefined;
  if (!found) {
    const mono = name.split(/[\s/]+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();
    return <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded bg-ink text-xs font-bold text-panel">{mono}</span>;
  }
  const hex = found.hex === "000000" || found.hex === "181717" ? "1a1814" : found.hex;
  return (
    <svg suppressHydrationWarning aria-hidden viewBox="0 0 24 24" className="size-8 shrink-0" fill={`#${hex}`}><path d={found.path} /></svg>
  );
}
