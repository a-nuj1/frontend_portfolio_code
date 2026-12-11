export default function HeartIcon({ filled = false, className = "size-5" }: { filled?: boolean; className?: string }) {
  return (
    <svg suppressHydrationWarning aria-hidden viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.65 12 21 12 21z" />
    </svg>
  );
}
