// ──────────────────────────────────────────────────────────────────────────
// TeacherStudio — the main page. Orchestrates the workflow:
//   Plan → Generate → Edit → Differentiate → Assess → Export
// Holds all state, runs generatePack(), shows a live progress indicator,
// then renders the editable PackViewer.
// ──────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from "react";
import type { PlanBrief, TeacherPack } from "@/lib/studioTypes";
import { generatePack, type GenProgress } from "@/lib/generatePack";
import PlanForm from "@/components/studio/PlanForm";
import PackViewer from "@/components/studio/PackViewer";
import LibraryView from "@/components/studio/LibraryView";
import {
  saveResource, updateResource, getCurrentUser, onAuthChange,
  type SessionUser, type ResourceRow,
} from "@/lib/resourceStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  GraduationCap, ArrowLeft, Loader2, CheckCircle2, XCircle, MinusCircle, Circle,
  Library, Save, Check,
} from "lucide-react";

type View = "plan" | "generating" | "pack" | "library";

export default function TeacherStudio() {
  const [view, setView] = useState<View>("plan");
  const [pack, setPack] = useState<TeacherPack | null>(null);
  const [progress, setProgress] = useState<GenProgress[]>([]);
  const [error, setError] = useState<string | null>(null);

  // save / library state
  const [user, setUser] = useState<SessionUser | null>(null);
  const [framework, setFramework] = useState<string>("acara");
  const [savedId, setSavedId] = useState<string | null>(null);   // set once a pack is saved
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveMsg, setSaveMsg] = useState<string>("");

  useEffect(() => {
    let active = true;
    getCurrentUser().then((u) => active && setUser(u));
    const off = onAuthChange((u) => active && setUser(u));
    return () => { active = false; off(); };
  }, []);

  const handleGenerate = async (brief: PlanBrief) => {
    setView("generating");
    setError(null);
    setProgress([]);
    setSavedId(null);
    setSaveState("idle");
    setFramework(brief.framework || "acara");
    try {
      const result = await generatePack(brief, { onProgress: setProgress });
      setPack(result);
      setView("pack");
    } catch (e) {
      setError((e as Error).message);
      setView("plan");
    }
  };

  // Save a new pack, or update it if it's already in the library.
  const handleSave = async () => {
    if (!pack) return;
    setSaveState("saving"); setSaveMsg("");
    try {
      if (savedId) {
        await updateResource(savedId, { content: pack });
      } else {
        const row = await saveResource({ pack, framework });
        setSavedId(row.id);
      }
      setSaveState("saved");
      setTimeout(() => setSaveState((s) => (s === "saved" ? "idle" : s)), 2500);
    } catch (e) {
      setSaveState("error");
      setSaveMsg((e as Error).message);
    }
  };

  // Re-open a saved resource from the library into the editor.
  const handleOpenResource = (resource: ResourceRow) => {
    setPack(resource.content);
    setFramework(resource.framework || "acara");
    setSavedId(resource.id);
    setSaveState("idle");
    setView("pack");
  };

  const startNew = () => {
    setPack(null); setSavedId(null); setSaveState("idle"); setError(null); setView("plan");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-900 leading-tight">Teacher Studio</h1>
              <p className="text-xs text-slate-500 leading-tight">ACARA v9 planning & resources</p>
            </div>
          </div>
          {view === "pack" ? (
            <div className="flex items-center gap-2">
              <SaveButton state={saveState} alreadySaved={!!savedId} onClick={handleSave} />
              <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setView("library")}>
                <Library className="h-4 w-4" /> Library
              </Button>
              <Button variant="ghost" size="sm" className="gap-1.5" onClick={startNew}>
                <ArrowLeft className="h-4 w-4" /> New plan
              </Button>
            </div>
          ) : view === "library" ? (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={startNew}>
              <ArrowLeft className="h-4 w-4" /> New plan
            </Button>
          ) : (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setView("library")}>
              <Library className="h-4 w-4" /> Library
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6">
        {/* Workflow stepper (hidden on the library screen) */}
        {view !== "library" && <Stepper view={view} />}

        {error && (
          <Card className="mb-5 border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-700 font-medium">Generation failed</p>
            <p className="text-sm text-red-600 mt-1">{error}</p>
            <p className="text-xs text-red-500 mt-2">Check that your Supabase edge functions are deployed and the AI key is set.</p>
          </Card>
        )}

        {saveState === "error" && view === "pack" && (
          <Card className="mb-5 border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-amber-700 font-medium">Couldn't save</p>
            <p className="text-sm text-amber-600 mt-1">{saveMsg}</p>
            <p className="text-xs text-amber-500 mt-2">Saving needs Supabase + Auth connected (do this in Lovable). Your work on screen is safe and can still be exported.</p>
          </Card>
        )}

        {view === "plan" && (
          <PlanForm onGenerate={handleGenerate} isGenerating={false} />
        )}

        {view === "generating" && (
          <GeneratingView progress={progress} />
        )}

        {view === "pack" && pack && (
          <PackViewer pack={pack} onChange={setPack} />
        )}

        {view === "library" && (
          <LibraryView onOpen={handleOpenResource} onNew={startNew} />
        )}
      </main>
    </div>
  );
}

// ── Save button with live state ──
function SaveButton({ state, alreadySaved, onClick }: {
  state: "idle" | "saving" | "saved" | "error"; alreadySaved: boolean; onClick: () => void;
}) {
  if (state === "saving") {
    return <Button size="sm" disabled className="gap-1.5"><Loader2 className="h-4 w-4 animate-spin" /> Saving…</Button>;
  }
  if (state === "saved") {
    return <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-600"><Check className="h-4 w-4" /> Saved</Button>;
  }
  return (
    <Button size="sm" className="gap-1.5" onClick={onClick}>
      <Save className="h-4 w-4" /> {alreadySaved ? "Update" : "Save to library"}
    </Button>
  );
}

// ── Workflow stepper ──
function Stepper({ view }: { view: View }) {
  const stages = ["Plan", "Generate", "Edit", "Differentiate", "Assess", "Export"];
  const activeIndex = view === "plan" ? 0 : view === "generating" ? 1 : 2;
  return (
    <div className="mb-6 overflow-x-auto">
      <div className="flex items-center gap-1.5 min-w-max">
        {stages.map((s, i) => (
          <div key={s} className="flex items-center gap-1.5">
            <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${
              i <= activeIndex ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
            }`}>{s}</div>
            {i < stages.length - 1 && <div className={`h-px w-4 ${i < activeIndex ? "bg-blue-600" : "bg-slate-200"}`} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Generating view with live step indicators ──
function GeneratingView({ progress }: { progress: GenProgress[] }) {
  return (
    <Card className="p-6 sm:p-10">
      <div className="flex items-center gap-3 mb-6">
        <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Building your teacher pack</h2>
          <p className="text-sm text-slate-500">Running focused AI calls for each section…</p>
        </div>
      </div>
      <div className="space-y-3">
        {progress.map((step) => (
          <div key={step.stage} className="flex items-start gap-3">
            <StatusIcon status={step.status} />
            <div className="flex-1">
              <p className={`text-sm font-medium ${
                step.status === "skipped" ? "text-slate-400" : "text-slate-700"
              }`}>{step.label}</p>
              {step.status === "error" && step.detail && (
                <p className="text-xs text-red-500 mt-0.5">{step.detail}</p>
              )}
              {step.status === "skipped" && <p className="text-xs text-slate-400">Not requested</p>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function StatusIcon({ status }: { status: GenProgress["status"] }) {
  if (status === "ok") return <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />;
  if (status === "running") return <Loader2 className="h-5 w-5 text-blue-500 animate-spin flex-shrink-0" />;
  if (status === "error") return <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />;
  if (status === "skipped") return <MinusCircle className="h-5 w-5 text-slate-300 flex-shrink-0" />;
  return <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" />;
}
