import "server-only";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, del, get, put } from "@vercel/blob";

/**
 * Files saved from /admin.
 * On Vercel: a private Blob store. On your computer: the .data folder.
 */
const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const localRoot = path.join(/* turbopackIgnore: true */ process.cwd(), ".data");

/** Vercel's own disk is read-only, so saving there needs a Blob store. */
export const canSave = useBlob || !process.env.VERCEL;

export class ChangedElsewhereError extends Error {}

export type StoredFile = { body: Uint8Array<ArrayBuffer>; etag: string | null };

export async function readStored(name: string, { fresh = false } = {}): Promise<StoredFile | null> {
  if (useBlob) {
    const result = await get(name, { access: "private", useCache: !fresh });
    if (!result || result.statusCode !== 200) return null;
    return { body: new Uint8Array(await new Response(result.stream).arrayBuffer()), etag: result.blob.etag };
  }
  try {
    return { body: new Uint8Array(await readFile(path.join(localRoot, name))), etag: null };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/** With `etag`, the write only succeeds if nobody changed the file since it was read. */
export async function writeStored(name: string, body: Buffer, contentType: string, etag?: string | null) {
  if (useBlob) {
    try {
      await put(name, body, { access: "private", contentType, ...(etag ? { ifMatch: etag } : {}) });
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) throw new ChangedElsewhereError();
      throw error;
    }
    return;
  }
  const file = path.join(localRoot, name);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, body);
}

export async function removeStored(name: string) {
  if (useBlob) await del(name);
  else await rm(path.join(localRoot, name), { force: true });
}
