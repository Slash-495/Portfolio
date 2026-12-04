"use client";

import * as React from "react";
import { FileText, ShieldCheck, Lock, Zap, CheckCircle2, Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function VeloraDemo() {
  const [viewMode, setViewMode] = React.useState<"concurrency" | "ratelimit" | "rls">("concurrency");
  const [simRun, setSimRun] = React.useState(false);

  const handleRunTest = () => {
    setSimRun(true);
    setTimeout(() => setSimRun(false), 500);
  };

  return (
    <div className="flex flex-col gap-4 p-4 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 font-mono text-xs">
      {/* Header Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold uppercase tracking-wider text-slate-300">
            VELORA: AI CAREER WORKSPACE • POSTGRES CONCURRENCY &amp; RLS TELEMETRY
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="metric">54 VITEST TESTS (99% COV)</Badge>
          <Badge variant="active">NEXT.JS 15 + SUPABASE</Badge>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setViewMode("concurrency")}
          className={`px-3 py-1.5 rounded-md border text-xs transition-all ${
            viewMode === "concurrency"
              ? "bg-emerald-950/70 border-emerald-500/80 text-emerald-300 font-semibold"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          1. Optimistic Locking (1,350 Writes)
        </button>
        <button
          onClick={() => setViewMode("ratelimit")}
          className={`px-3 py-1.5 rounded-md border text-xs transition-all ${
            viewMode === "ratelimit"
              ? "bg-emerald-950/70 border-emerald-500/80 text-emerald-300 font-semibold"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          2. Atomic Postgres-RPC Limiter
        </button>
        <button
          onClick={() => setViewMode("rls")}
          className={`px-3 py-1.5 rounded-md border text-xs transition-all ${
            viewMode === "rls"
              ? "bg-emerald-950/70 border-emerald-500/80 text-emerald-300 font-semibold"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          3. RLS &amp; Index EXPLAIN ANALYZE
        </button>
      </div>

      {viewMode === "concurrency" && (
        <div className="space-y-3 p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> DEBOUNCED AUTOSAVE OPTIMISTIC LOCKING
            </span>
            <span className="text-slate-400">version column + Postgres trigger</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">CONCURRENT WRITES</div>
              <div className="text-lg font-bold text-white mt-0.5">1,350</div>
              <div className="text-[10px] text-slate-400">Simultaneous resume saves</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">COMMITTED WINNERS</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">Exactly 1</div>
              <div className="text-[10px] text-slate-400">Stale writes cleanly rejected</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">LOST UPDATES</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">0</div>
              <div className="text-[10px] text-slate-400">Verified under load test</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
            Every resume studio save checks the row <code className="text-emerald-300">version</code> column enforced by a PostgreSQL trigger, preventing silent overwrites across concurrent browser tabs.
          </p>
        </div>
      )}

      {viewMode === "ratelimit" && (
        <div className="space-y-3 p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> 10 AUTHENTICATED GEMINI API ROUTES
            </span>
            <span className="text-slate-400">25s timeout + exponential backoff</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">BURST LOAD</div>
              <div className="text-lg font-bold text-white mt-0.5">50 reqs</div>
              <div className="text-[10px] text-slate-400">Simultaneous AI calls</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">RPC ADMITTED</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">10 / 50</div>
              <div className="text-[10px] text-slate-400">Atomic Postgres-RPC gate</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">REPRODUCIBILITY</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">20 / 20</div>
              <div className="text-[10px] text-slate-400">Zero race-condition leaks</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
            Powers Resume Studio enhancement, Kanban job tracking, and AI mock interviews without exposing quota to race conditions.
          </p>
        </div>
      )}

      {viewMode === "rls" && (
        <div className="space-y-3 p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> MULTI-TENANT RLS &amp; INDEX SPEEDUP
            </span>
            <span className="text-slate-400">GitHub Actions CI</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">QUERY LATENCY (INDEXED)</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">0.11 ms</div>
              <div className="text-[10px] text-slate-400">Cut from 0.91 ms (8.4x, EXPLAIN)</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">TENANT ISOLATION</div>
              <div className="text-lg font-bold text-white mt-0.5">100% Tables</div>
              <div className="text-[10px] text-slate-400">Supabase Row-Level Security</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">VITEST CI SUITE</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">54 Tests</div>
              <div className="text-[10px] text-slate-400">99% resume &amp; app data coverage</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
            Every user-owned table enforces Postgres RLS policies, verified alongside 54 Vitest tests running automatically under GitHub Actions CI.
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
        <Button
          size="sm"
          variant="glow"
          onClick={handleRunTest}
          disabled={simRun}
          className="text-emerald-400 border-emerald-500/40 hover:border-emerald-400 gap-1.5"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {simRun ? "Verifying Postgres Trigger & RLS..." : "Verify Load & Coverage Specs"}
        </Button>
        <a
          href="https://veloraa-blue.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="text-[11px] text-slate-400 hover:text-emerald-400 underline transition-colors"
        >
          Open Live App (veloraa-blue.vercel.app) &rarr;
        </a>
      </div>
    </div>
  );
}
