export type Point = [number, number];

/** Inner/outer radius ratio of the khatam, the {8/2} star used in Khiva tilework. */
export const KHATAM_RATIO = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);

export function khatam(radius: number, cx = 0, cy = 0): Point[] {
  return Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? radius : radius * KHATAM_RATIO;
    const angle = (i * Math.PI) / 8;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  });
}

export function toPath(points: Point[]): string {
  return `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;
}
