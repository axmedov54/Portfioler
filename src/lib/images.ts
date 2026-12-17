import "server-only";
import { randomUUID } from "node:crypto";
import { readStored, removeStored, writeStored } from "./storage";

const types = { webp: "image/webp", jpg: "image/jpeg", png: "image/png" } as const;
type Extension = keyof typeof types;
const namePattern = /^[0-9a-f-]{36}\.(webp|jpg|png)$/;
const MAX_BYTES = 3.5 * 1024 * 1024;

/** Looks at the file's first bytes, because its name and declared type can say anything. */
function detect(bytes: Buffer): Extension | null {
  if (bytes.subarray(0, 4).toString("latin1") === "RIFF" && bytes.subarray(8, 12).toString("latin1") === "WEBP") return "webp";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  return null;
}

export async function saveImage(file: File): Promise<{ url: string } | { error: "size" | "type" }> {
  if (file.size > MAX_BYTES) return { error: "size" };
  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = detect(bytes);
  if (!extension) return { error: "type" };
  const name = `${randomUUID()}.${extension}`;
  await writeStored(`images/${name}`, bytes, types[extension]);
  return { url: `/media/${name}` };
}

export async function readImage(name: string) {
  const match = namePattern.exec(name);
  if (!match) return null;
  const stored = await readStored(`images/${name}`);
  return stored && { body: stored.body, type: types[match[1] as Extension] };
}

/** Only touches uploads. Pictures from /public are left alone. */
export async function removeImage(url: string | null) {
  const name = url?.startsWith("/media/") ? url.slice(7) : "";
  if (!namePattern.test(name)) return;
  try {
    await removeStored(`images/${name}`);
  } catch (error) {
    // The project itself is already saved. A leftover file does no harm.
    console.error("Could not remove an old image:", error instanceof Error ? error.message : error);
  }
}
