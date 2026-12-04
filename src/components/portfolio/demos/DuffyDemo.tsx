"use client";

import * as React from "react";
import { Video, Sparkles, Database, Zap, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function DuffyDemo() {
  const [viewMode, setViewMode] = React.useState<"redis" | "stampede" | "exchange">("redis");
  const [redisOnline, setRedisOnline] = React.useState(true);

  return (
    <div className="flex flex-col gap-4 p-4 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 font-mono text-xs">
      {/* Header Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Video className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold uppercase tracking-wider text-slate-300">
            DUFFY: LANGUAGE PLATFORM, REDIS FAILOVER &amp; STREAM WEBRTC
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="metric">33 VITEST/SUPERTEST CI</Badge>
          <Badge variant="active">LIVE: DUFFY.ONRENDER.COM</Badge>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setViewMode("redis")}
          className={`px-3 py-1.5 rounded-md border text-xs transition-all ${
            viewMode === "redis"
              ? "bg-emerald-950/70 border-emerald-500/80 text-emerald-300 font-semibold"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          1. Redis + MongoDB Fallback
        </button>
        <button
          onClick={() => setViewMode("stampede")}
          className={`px-3 py-1.5 rounded-md border text-xs transition-all ${
            viewMode === "stampede"
              ? "bg-emerald-950/70 border-emerald-500/80 text-emerald-300 font-semibold"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          2. Single-Flight &amp; Lua Limiter
        </button>
        <button
          onClick={() => setViewMode("exchange")}
          className={`px-3 py-1.5 rounded-md border text-xs transition-all ${
            viewMode === "exchange"
              ? "bg-emerald-950/70 border-emerald-500/80 text-emerald-300 font-semibold"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          3. CEFR Coaching &amp; WebRTC
        </button>
      </div>

      {viewMode === "redis" && (
        <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" /> SORTED SETS LEADERBOARD &amp; MID-LOAD FAILOVER
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setRedisOnline((prev) => !prev)}
              className="text-[11px] border-slate-700 text-slate-200"
            >
              {redisOnline ? "Simulate Mid-Load Redis Shutdown" : "Restore Redis Cache"}
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">ACTIVE PATH</div>
              <div className={`text-sm font-bold mt-1 ${redisOnline ? "text-emerald-400" : "text-amber-400"}`}>
                {redisOnline ? "Redis Sorted Sets" : "MongoDB Atlas Fallback"}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {redisOnline ? "Cache-aside healthy" : "Automatic failover active"}
              </div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">LEADERBOARD p50</div>
              <div className="text-lg font-bold text-white mt-0.5">
                {redisOnline ? "106 ms" : "700 ms"}
              </div>
              <div className="text-[10px] text-emerald-400 mt-0.5">
                {redisOnline ? "6.6x faster vs Atlas" : "Degraded but responsive"}
              </div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">FAILED REQUESTS</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">0 / 7,495</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Mid-load shutdown resilience</div>
            </div>
          </div>
        </div>
      )}

      {viewMode === "stampede" && (
        <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col gap-3">
          <div className="text-emerald-400 font-semibold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> CACHE STAMPEDE COALESCING &amp; LUA SLIDING WINDOW
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">STAMPEDE DEDUP</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">100 → 1 call</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Single-flight coalescing</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">PROMPT CACHE KEY</div>
              <div className="text-lg font-bold text-white mt-0.5">SHA-256</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Cache-aside prompt lookup</div>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-500">LUA LIMITER BURST</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">10 / 100</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Exact in 20/20 trials</div>
            </div>
          </div>
        </div>
      )}

      {viewMode === "exchange" && (
        <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col gap-3 font-sans text-xs">
          <div className="flex items-center justify-between font-mono text-[11px] pb-2 border-b border-slate-800">
            <span className="text-emerald-400 font-bold uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> SM-2 SRS + CEFR-Adaptive Coach + Stream WebRTC
            </span>
            <span className="text-slate-400 font-mono">JWT + RBAC + Zod</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded bg-slate-950/70 border border-slate-800">
              <div className="font-mono text-[10px] text-emerald-400 mb-1">SM-2 &amp; CEFR AI COACHING</div>
              <p className="text-slate-300 leading-relaxed">
                Schedules flashcard reviews using SuperMemo-2 ease factors while Gemini adapts dialogue prompts to learner CEFR proficiency.
              </p>
            </div>
            <div className="p-3 rounded bg-slate-950/70 border border-slate-800">
              <div className="font-mono text-[10px] text-emerald-400 mb-1">STREAM WEBRTC PARTNER EXCHANGE</div>
              <p className="text-slate-300 leading-relaxed">
                Real-time video &amp; chat language exchange paired with RBAC-gated educator classroom tools and Zod payload schemas.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Row */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-800">
        <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          JWT Auth • RBAC • Zod Validation • MongoDB Fallback
        </span>
        <a
          href="https://duffy.onrender.com/"
          target="_blank"
          rel="noreferrer"
          className="text-[11px] text-slate-400 hover:text-emerald-400 underline transition-colors"
        >
          Open Live App (duffy.onrender.com) &rarr;
        </a>
      </div>
    </div>
  );
}
