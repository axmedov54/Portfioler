import { khatam, toPath } from "@/lib/star";

const star = toPath(khatam(100));

/** Still drawing of the model, shown until WebGL is ready and kept if it never is. */
export function StackPoster() {
  return (
    <svg
      viewBox="-120 -170 240 340"
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 h-[34svh] -translate-x-1/2 wide:top-1/2 wide:bottom-auto wide:left-[75.5%] wide:h-[68svh] wide:-translate-y-1/2"
    >
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${(i - 1.5) * 58}) scale(1 .46) rotate(18)`}>
          <path d={star} fill="var(--panel-strong)" stroke={i === 0 ? "var(--green)" : "var(--blue)"} strokeWidth="1.5" />
          <path d={star} transform="scale(.7)" fill="none" stroke="var(--line)" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
