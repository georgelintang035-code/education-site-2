// ──────────────────────────────────────────────────────────────────────────
// resourceStore — the save / library data layer.
//
// Talks to the Supabase `resources` table (see supabase/migrations/0001_init.sql)
// and to Supabase Auth. Everything is written so the app STILL RUNS before
// Supabase is connected: if there's no client/session, calls resolve to a clear
// "not signed in" state instead of throwing. Row-Level Security on the table
// already scopes every read/write to the logged-in teacher, so the queries here
// don't need to filter by owner_id manually.
// ──────────────────────────────────────────────────────────────────────────
import { supabase } from "@/integrations/supabase/client";
import type { TeacherPack } from "./studioTypes";

export interface ResourceRow {
  id: string;
  title: string;
  type: string;            // lesson | series | activity_sheet
  subject: string | null;
  year_levels: string[] | null;
  framework: string | null;
  topic: string | null;
  content: TeacherPack;
  thumbnail_url: string | null;
  created_at: string;
  updated_at: string;
}

// A trimmed row for the library grid (no heavy `content` payload).
export type ResourceSummary = Omit<ResourceRow, "content">;

export interface SaveInput {
  pack: TeacherPack;
  framework?: string;
  title?: string;          // optional override; otherwise derived from the pack
}

// ── helpers ───────────────────────────────────────────────────────────────

function client() {
  // supabase may be undefined if env vars aren't set yet (pre-connection).
  return (supabase as typeof supabase | undefined) || null;
}

/** A friendly title for a pack when the teacher hasn't named it. */
export function deriveTitle(pack: TeacherPack): string {
  const topic = pack?.meta?.topic?.trim();
  const subject = pack?.meta?.subject?.trim();
  const unit = pack?.unit_overview?.unit_title?.trim();
  if (unit) return unit;
  if (topic && subject) return `${subject}: ${topic}`;
  return topic || subject || "Untitled resource";
}

/** Infer the resource `type` from the pack shape. */
function deriveType(pack: TeacherPack): string {
  if (pack?.unit_overview && (pack.lesson_plans?.length || 0) > 1) return "series";
  if ((pack.lesson_plans?.length || 0) <= 1 && (pack.worksheets?.length || 0) > 0 && !pack.unit_overview) {
    return "activity_sheet";
  }
  return "lesson";
}

export class NotSignedInError extends Error {
  constructor() { super("Not signed in"); this.name = "NotSignedInError"; }
}

// ── auth ────────────────────────────────────────────────────────────────────

export interface SessionUser { id: string; email: string | null; }

export async function getCurrentUser(): Promise<SessionUser | null> {
  const c = client();
  if (!c) return null;
  try {
    const { data } = await c.auth.getUser();
    if (!data?.user) return null;
    return { id: data.user.id, email: data.user.email ?? null };
  } catch {
    return null;
  }
}

/** Subscribe to sign-in / sign-out. Returns an unsubscribe fn (safe no-op if no client). */
export function onAuthChange(cb: (user: SessionUser | null) => void): () => void {
  const c = client();
  if (!c) { cb(null); return () => {}; }
  const { data } = c.auth.onAuthStateChange((_event, session) => {
    cb(session?.user ? { id: session.user.id, email: session.user.email ?? null } : null);
  });
  return () => data.subscription.unsubscribe();
}

/** Magic-link sign-in (passwordless). Lovable can also enable Google later. */
export async function signInWithEmail(email: string): Promise<void> {
  const c = client();
  if (!c) throw new Error("Supabase isn't connected yet. Connect it in Lovable to enable accounts.");
  const { error } = await c.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined },
  });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  const c = client();
  if (!c) return;
  await c.auth.signOut();
}

// ── resources CRUD ──────────────────────────────────────────────────────────

/** Save a freshly generated (or edited) pack as a new library resource. */
export async function saveResource(input: SaveInput): Promise<ResourceRow> {
  const c = client();
  if (!c) throw new Error("Supabase isn't connected yet. Connect it in Lovable to enable saving.");
  const user = await getCurrentUser();
  if (!user) throw new NotSignedInError();

  const { pack } = input;
  const row = {
    owner_id: user.id,
    title: (input.title?.trim() || deriveTitle(pack)).slice(0, 200),
    type: deriveType(pack),
    subject: pack?.meta?.subject ?? null,
    year_levels: pack?.meta?.year_levels ?? null,
    framework: input.framework ?? "acara",
    topic: pack?.meta?.topic ?? null,
    content: pack,
    thumbnail_url: null,
  };
  const { data, error } = await c.from("resources").insert(row).select().single();
  if (error) throw error;
  return data as ResourceRow;
}

/** Update an existing resource (after inline edits). */
export async function updateResource(id: string, patch: Partial<Pick<ResourceRow, "title" | "content">>): Promise<void> {
  const c = client();
  if (!c) throw new Error("Supabase isn't connected yet.");
  const body: Record<string, unknown> = {};
  if (patch.title !== undefined) body.title = patch.title.slice(0, 200);
  if (patch.content !== undefined) body.content = patch.content;
  if (Object.keys(body).length === 0) return;
  const { error } = await c.from("resources").update(body).eq("id", id);
  if (error) throw error;
}

/** List the signed-in teacher's resources for the library grid. */
export async function listResources(opts?: { search?: string; type?: string }): Promise<ResourceSummary[]> {
  const c = client();
  if (!c) return [];
  const user = await getCurrentUser();
  if (!user) return [];

  let q = c
    .from("resources")
    .select("id,title,type,subject,year_levels,framework,topic,thumbnail_url,created_at,updated_at")
    .order("updated_at", { ascending: false });

  if (opts?.type && opts.type !== "all") q = q.eq("type", opts.type);
  if (opts?.search?.trim()) {
    const s = opts.search.trim();
    q = q.or(`title.ilike.%${s}%,topic.ilike.%${s}%,subject.ilike.%${s}%`);
  }
  const { data, error } = await q;
  if (error) throw error;
  return (data || []) as ResourceSummary[];
}

/** Load one full resource (with its pack content) to reopen it. */
export async function loadResource(id: string): Promise<ResourceRow | null> {
  const c = client();
  if (!c) return null;
  const { data, error } = await c.from("resources").select("*").eq("id", id).single();
  if (error) {
    if ((error as { code?: string }).code === "PGRST116") return null; // no row
    throw error;
  }
  return data as ResourceRow;
}

export async function renameResource(id: string, title: string): Promise<void> {
  return updateResource(id, { title: title.trim() || "Untitled resource" });
}

export async function deleteResource(id: string): Promise<void> {
  const c = client();
  if (!c) throw new Error("Supabase isn't connected yet.");
  const { error } = await c.from("resources").delete().eq("id", id);
  if (error) throw error;
}
