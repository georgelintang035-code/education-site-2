// ──────────────────────────────────────────────────────────────────────────
// LibraryView — the teacher's saved-resource dashboard.
//   • Grid of resource cards (newest first), with search + type filter
//   • Open (reload into the editor), rename, delete
//   • A friendly sign-in panel when no one is logged in
//   • A clear "connect Supabase" notice when the backend isn't wired yet
//
// All data access goes through resourceStore, which degrades gracefully before
// Supabase is connected — so this screen renders fine in a fresh Lovable project
// and "comes alive" the moment Supabase + Auth are enabled.
// ──────────────────────────────────────────────────────────────────────────
import { useEffect, useState, useCallback } from "react";
import {
  listResources, deleteResource, renameResource, loadResource,
  getCurrentUser, onAuthChange, signInWithEmail, signOut,
  type ResourceSummary, type SessionUser, type ResourceRow,
} from "@/lib/resourceStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen, FileText, Layers, Search, Trash2, Pencil, FolderOpen,
  LogIn, LogOut, Loader2, Mail, Plus, RefreshCw,
} from "lucide-react";

interface LibraryViewProps {
  onOpen: (resource: ResourceRow) => void;
  onNew: () => void;
}

const TYPE_META: Record<string, { label: string; icon: typeof BookOpen; tint: string }> = {
  series:         { label: "Unit / Series",  icon: Layers,   tint: "text-violet-600 bg-violet-50" },
  lesson:         { label: "Lesson",         icon: BookOpen, tint: "text-blue-600 bg-blue-50" },
  activity_sheet: { label: "Activity sheet", icon: FileText, tint: "text-emerald-600 bg-emerald-50" },
};

export default function LibraryView({ onOpen, onNew }: LibraryViewProps) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [items, setItems] = useState<ResourceSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // auth bootstrap
  useEffect(() => {
    let active = true;
    getCurrentUser().then((u) => { if (active) { setUser(u); setAuthReady(true); } });
    const off = onAuthChange((u) => { if (active) setUser(u); });
    return () => { active = false; off(); };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      setItems(await listResources({ search, type: typeFilter }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter]);

  // reload when signed in or filters change (debounced for search)
  useEffect(() => {
    if (!user) { setItems([]); return; }
    const t = setTimeout(refresh, 250);
    return () => clearTimeout(t);
  }, [user, search, typeFilter, refresh]);

  const handleOpen = async (id: string) => {
    setBusyId(id); setError(null);
    try {
      const full = await loadResource(id);
      if (full) onOpen(full);
      else setError("That resource could not be found.");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete “${title}”? This can't be undone.`)) return;
    setBusyId(id);
    try { await deleteResource(id); setItems((xs) => xs.filter((x) => x.id !== id)); }
    catch (e) { setError((e as Error).message); }
    finally { setBusyId(null); }
  };

  const handleRename = async (id: string, current: string) => {
    const next = prompt("Rename resource", current);
    if (next == null || next.trim() === current) return;
    setBusyId(id);
    try {
      await renameResource(id, next);
      setItems((xs) => xs.map((x) => (x.id === id ? { ...x, title: next.trim() } : x)));
    } catch (e) { setError((e as Error).message); }
    finally { setBusyId(null); }
  };

  // ── not signed in ──
  if (authReady && !user) {
    return <SignInPanel />;
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">My library</h2>
          <p className="text-sm text-slate-500">{user?.email ? `Signed in as ${user.email}` : "Your saved resources"}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="gap-1.5" onClick={onNew}><Plus className="h-4 w-4" /> New plan</Button>
          {user && <Button size="sm" variant="ghost" className="gap-1.5 text-slate-500" onClick={() => signOut()}><LogOut className="h-4 w-4" /> Sign out</Button>}
        </div>
      </div>

      {/* search + filters */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input className="pl-9" placeholder="Search by title, topic or subject…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-1">
          {["all", "series", "lesson", "activity_sheet"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition ${
                typeFilter === t ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {t === "all" ? "All" : TYPE_META[t]?.label ?? t}
            </button>
          ))}
        </div>
        <Button size="icon" variant="ghost" onClick={refresh} title="Refresh"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></Button>
      </div>

      {error && <Card className="mb-4 border-amber-200 bg-amber-50 p-3"><p className="text-sm text-amber-700">{error}</p></Card>}

      {/* grid */}
      {loading && items.length === 0 ? (
        <div className="flex items-center gap-2 text-slate-400 py-12 justify-center"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : items.length === 0 ? (
        <EmptyState onNew={onNew} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <ResourceCard
              key={r.id}
              r={r}
              busy={busyId === r.id}
              onOpen={() => handleOpen(r.id)}
              onRename={() => handleRename(r.id, r.title)}
              onDelete={() => handleDelete(r.id, r.title)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ResourceCard({ r, busy, onOpen, onRename, onDelete }: {
  r: ResourceSummary; busy: boolean; onOpen: () => void; onRename: () => void; onDelete: () => void;
}) {
  const meta = TYPE_META[r.type] ?? TYPE_META.lesson;
  const Icon = meta.icon;
  const when = new Date(r.updated_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  return (
    <Card className="p-4 flex flex-col gap-3 hover:shadow-md transition group">
      <div className="flex items-start justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium ${meta.tint}`}>
          <Icon className="h-3.5 w-3.5" /> {meta.label}
        </span>
        {busy && <Loader2 className="h-4 w-4 animate-spin text-slate-400" />}
      </div>

      <button onClick={onOpen} className="text-left flex-1">
        <h3 className="font-semibold text-slate-900 leading-snug line-clamp-2">{r.title}</h3>
        <p className="text-xs text-slate-500 mt-1">
          {[r.subject, (r.year_levels || []).join(", ")].filter(Boolean).join(" · ") || "—"}
        </p>
      </button>

      <div className="flex items-center justify-between pt-1 border-t">
        <span className="text-xs text-slate-400">{when}</span>
        <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition">
          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={onOpen} title="Open"><FolderOpen className="h-3.5 w-3.5" /></Button>
          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={onRename} title="Rename"><Pencil className="h-3.5 w-3.5" /></Button>
          <Button size="icon" variant="ghost" className="h-7 w-7 text-red-500 hover:text-red-600" onClick={onDelete} title="Delete"><Trash2 className="h-3.5 w-3.5" /></Button>
        </div>
      </div>
    </Card>
  );
}

function EmptyState({ onNew }: { onNew: () => void }) {
  return (
    <Card className="p-10 text-center border-dashed">
      <FolderOpen className="h-8 w-8 text-slate-300 mx-auto mb-3" />
      <h3 className="font-semibold text-slate-700">No saved resources yet</h3>
      <p className="text-sm text-slate-500 mt-1 mb-4">Generate a teacher pack, then hit <b>Save to library</b> to keep it here.</p>
      <Button size="sm" className="gap-1.5" onClick={onNew}><Plus className="h-4 w-4" /> Create your first resource</Button>
    </Card>
  );
}

// ── sign-in (magic link) ──
function SignInPanel() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    if (!email.trim()) return;
    setState("sending"); setMsg("");
    try {
      await signInWithEmail(email.trim());
      setState("sent");
    } catch (e) {
      setState("error"); setMsg((e as Error).message);
    }
  };

  return (
    <Card className="max-w-md mx-auto p-6 sm:p-8 mt-4">
      <div className="h-11 w-11 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
        <LogIn className="h-5.5 w-5.5 text-white" />
      </div>
      <h2 className="text-lg font-semibold text-slate-900">Sign in to your library</h2>
      <p className="text-sm text-slate-500 mt-1 mb-5">
        Enter your email and we'll send a one-tap sign-in link. No password needed.
      </p>

      {state === "sent" ? (
        <Card className="bg-emerald-50 border-emerald-200 p-4 flex items-start gap-2.5">
          <Mail className="h-4.5 w-4.5 text-emerald-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-emerald-800">Check your email</p>
            <p className="text-sm text-emerald-700">We sent a sign-in link to {email}. Open it on this device.</p>
          </div>
        </Card>
      ) : (
        <>
          <div className="relative mb-3">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="email"
              className="pl-9"
              placeholder="you@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
          </div>
          <Button className="w-full gap-1.5" onClick={submit} disabled={state === "sending"}>
            {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <><LogIn className="h-4 w-4" /> Send sign-in link</>}
          </Button>
          {state === "error" && (
            <p className="text-sm text-amber-700 mt-3 bg-amber-50 border border-amber-200 rounded-md p-2.5">{msg}</p>
          )}
        </>
      )}
    </Card>
  );
}
