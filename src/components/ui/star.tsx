import { khatam, toPath } from "@/lib/star";

const outer = toPath(khatam(48, 50, 50));
const inner = toPath(khatam(20, 50, 50));

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path d={`${outer}${inner}`} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
