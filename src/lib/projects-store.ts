import "server-only";
import { unstable_cache, updateTag } from "next/cache";
import { starterProjects, type Project } from "@/content/projects";
import { ChangedElsewhereError, readStored, writeStored } from "./storage";

const FILE = "projects.json";
const TAG = "projects";

async function readSaved(): Promise<{ projects: Project[] | null; etag: string | null }> {
  const stored = await readStored(FILE, { fresh: true });
  if (!stored) return { projects: null, etag: null };
  return { projects: JSON.parse(new TextDecoder().decode(stored.body)) as Project[], etag: stored.etag };
}

// The starter list stays outside the cache, so editing it in code shows up at once.
const readSavedCached = unstable_cache(async () => (await readSaved()).projects, [TAG], { tags: [TAG] });

/** For the public site: cached until something is saved in /admin. */
export async function getPublishedProjects(): Promise<Project[]> {
  return ((await readSavedCached()) ?? starterProjects).filter((project) => project.published);
}

/** For /admin: always the latest list, drafts included. */
export async function getAllProjects(): Promise<Project[]> {
  return (await readSaved()).projects ?? starterProjects;
}

/** Call from a server action, after checking the session. */
export async function changeProjects(change: (projects: Project[]) => Project[]) {
  for (let attempt = 0; ; attempt++) {
    const { projects, etag } = await readSaved();
    const next = change(projects ?? starterProjects);
    try {
      await writeStored(FILE, Buffer.from(JSON.stringify(next, null, 2)), "application/json", etag);
      break;
    } catch (error) {
      // Saved from another tab in the meantime: apply the change to the newer list.
      if (!(error instanceof ChangedElsewhereError) || attempt === 2) throw error;
    }
  }
  updateTag(TAG);
}
