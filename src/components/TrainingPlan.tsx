"use client";

import { useCallback, useEffect, useState } from "react";
import { PLAN, WEEK } from "@/lib/plan";

// ── localStorage keys ──────────────────────────────────────
const CHECKS_KEY = "gymChecks_cl_v1";
const WEEK_KEY = "gymWeek_cl_v1";

type Checks = Record<string, 1>;

const trainingKeys = WEEK.filter((d) => !d.off).map((d) => d.key);

// JS Date.getDay(): 0=Sun … 6=Sat → our day keys.
const WEEKDAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const todayKey = () => WEEKDAY_KEYS[new Date().getDay()];

export default function TrainingPlan() {
  const [activeDay, setActiveDay] = useState("sat");
  const [today, setToday] = useState<string | null>(null);
  const [checks, setChecks] = useState<Checks>({});
  const [weekNum, setWeekNum] = useState(3);
  const [confirming, setConfirming] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Hydrate from localStorage after mount (avoids SSR mismatch).
  useEffect(() => {
    // Select the current day of the week on load.
    const tk = todayKey();
    setToday(tk);
    setActiveDay(tk);
    try {
      const c = JSON.parse(localStorage.getItem(CHECKS_KEY) || "{}");
      if (c && typeof c === "object") setChecks(c);
    } catch {
      /* ignore */
    }
    try {
      const w = parseInt(localStorage.getItem(WEEK_KEY) || "", 10);
      if (!isNaN(w)) setWeekNum(w);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  // Persist.
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(CHECKS_KEY, JSON.stringify(checks));
    } catch {
      /* ignore */
    }
  }, [checks, loaded]);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(WEEK_KEY, String(weekNum));
    } catch {
      /* ignore */
    }
  }, [weekNum, loaded]);

  // ── Derived ──────────────────────────────────────────────
  const key = (day: string, i: number) => `${day}:${i}`;
  const isDone = (day: string, i: number) => !!checks[key(day, i)];

  const dayComplete = useCallback(
    (k: string) => {
      const d = PLAN[k];
      if (!d) return false;
      return d.exercises.every((_, i) => !!checks[key(k, i)]);
    },
    [checks]
  );

  const toggle = (day: string, i: number) => {
    const k = key(day, i);
    setChecks((s) => {
      const c = { ...s };
      if (c[k]) delete c[k];
      else c[k] = 1;
      return c;
    });
  };

  const selectDay = (k: string) => {
    const w = WEEK.find((d) => d.key === k);
    if (w && !w.off) {
      setActiveDay(k);
      setConfirming(false);
    }
  };

  const doReset = () => {
    setChecks({});
    setWeekNum((w) => w + 1);
    setConfirming(false);
    setActiveDay("sat");
  };

  const day = activeDay;
  const d = PLAN[day];
  const isTraining = !!d;

  const total = isTraining ? d.exercises.length : 0;
  const doneCount = isTraining
    ? d.exercises.reduce((n, _, i) => n + (isDone(day, i) ? 1 : 0), 0)
    : 0;

  const r = 26;
  const circ = 2 * Math.PI * r;
  const pct = total ? doneCount / total : 0;
  const dash = (circ * (1 - pct)).toFixed(1);

  const daysComplete = trainingKeys.filter((k) => dayComplete(k)).length;
  const daysTotal = trainingKeys.length;
  const weekPct = Math.round((daysComplete / daysTotal) * 100);
  const weekDone = daysComplete === daysTotal;

  const restLabel = WEEK.find((w) => w.key === day)?.short || "Rest";
  const isToday = day === today;

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center max-w-[500px] mx-auto pt-4 pb-14 sm:pt-10">
      <div className="w-full">
        {/* ── Header ─────────────────────────────────── */}
        <div className="px-[18px] pt-3 pb-3.5">
          <div className="flex items-start justify-between gap-3.5">
            <div className="min-w-0">
              <div className="text-[11px] tracking-[0.16em] uppercase text-text-dim font-bold">
                Push / Pull / Legs
              </div>
              <div className="font-black uppercase tracking-[0.01em] text-[34px] leading-[0.98] text-text mt-1.5">
                {isTraining ? d.label : restLabel}
              </div>
              <div className="inline-block text-[12px] text-accent-ink bg-accent mt-[9px] font-extrabold py-1 px-2.5 tracking-[0.02em] uppercase">
                {isTraining ? d.typeLabel : "Rest"}
              </div>
            </div>
            <div className="relative w-[62px] h-[62px] flex-none">
              <svg width="62" height="62" viewBox="0 0 62 62">
                <circle
                  cx="31"
                  cy="31"
                  r={r}
                  fill="none"
                  stroke="var(--color-surface)"
                  strokeWidth="6"
                />
                <circle
                  cx="31"
                  cy="31"
                  r={r}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="6"
                  strokeLinecap="butt"
                  strokeDasharray={circ.toFixed(1)}
                  strokeDashoffset={dash}
                  transform="rotate(-90 31 31)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="text-[14px] font-extrabold text-text">
                  {doneCount}/{total}
                </span>
                <span className="text-[8px] font-bold tracking-[0.08em] text-text-dim uppercase mt-0.5">
                  done
                </span>
              </div>
            </div>
          </div>
          <div className="text-[13px] text-text-dim mt-[11px]">
            {isTraining ? d.sub : "Recovery day"}
          </div>
        </div>

        {/* ── Week strip ─────────────────────────────── */}
        <div className="grid grid-cols-7 gap-[5px] px-4 pb-4">
          {WEEK.map((w) => {
            const active = w.key === day;
            const complete = !w.off && dayComplete(w.key);
            return (
              <button
                key={w.key}
                onClick={() => selectDay(w.key)}
                disabled={w.off}
                className={[
                  "flex flex-col items-center justify-center py-[9px] px-0.5 rounded-md border min-h-[54px] outline-none transition-colors",
                  w.off
                    ? "bg-surface2 text-text-faint border-dashed cursor-default"
                    : active
                      ? "bg-accent text-accent-ink border-accent cursor-pointer"
                      : "bg-surface text-text-dim border-border cursor-pointer",
                  w.key === today ? "border border-solid border-[#C9F73E]" : "",
                ].join(" ")}
              >
                <span className="text-[12px] font-extrabold leading-none">
                  {w.short}
                </span>
                <span className="text-[9px] opacity-[0.66] leading-none mt-[3px] uppercase tracking-[0.02em]">
                  {w.type}
                </span>
                {complete && (
                  <span className="w-1 h-1 rounded-full bg-current mt-1" />
                )}
              </button>
            );
          })}
        </div>

        {/* ── Training day body ──────────────────────── */}
        {isTraining ? (
          <div>
            <div className="mx-4 mb-3.5 py-[11px] px-3.5 bg-surface2 border border-border rounded-[var(--radius-sm)] text-[12px] text-text-dim flex gap-2 items-baseline">
              <span className="text-accent font-extrabold uppercase tracking-[0.05em] whitespace-nowrap">
                Warm-up
              </span>
              <span className="leading-[1.45]">{d.warmup}</span>
            </div>

            <div className="px-4 pb-[18px]">
              {d.exercises.map((x, i) => {
                const done = isDone(day, i);
                return (
                  <div
                    key={i}
                    className="bg-surface border border-border rounded-[var(--radius-card)] overflow-hidden mb-[13px]"
                  >
                    <div className="relative">
                      <ExerciseImage src={x.gif} alt={x.name} />
                      <div className="absolute top-[11px] left-[11px] w-[26px] h-[26px] bg-[rgba(7,8,7,.78)] text-accent text-[12px] font-extrabold flex items-center justify-center rounded-[5px] backdrop-blur-[4px]">
                        {i + 1}
                      </div>
                    </div>
                    <div className="pt-[15px] px-4 pb-[17px]">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="font-extrabold uppercase tracking-[0.01em] text-[16px] leading-[1.13] text-text">
                            {x.name}
                          </div>
                          <div className="text-[12px] text-text-dim mt-1.5 leading-[1.42]">
                            {x.muscle}
                          </div>
                        </div>
                        <button
                          onClick={() => toggle(day, i)}
                          aria-label={done ? "Mark not done" : "Mark done"}
                          className={[
                            "flex-none w-9 h-9 rounded-[7px] cursor-pointer flex items-center justify-center",
                            done
                              ? "border-none bg-accent text-accent-ink text-[16px] font-extrabold"
                              : "border border-border bg-transparent text-text-dim text-[21px] font-light leading-none",
                          ].join(" ")}
                        >
                          {done ? "✓" : "+"}
                        </button>
                      </div>
                      <div className="mt-[13px]">
                        <span className="text-[13px] font-extrabold text-accent-ink bg-accent rounded-[4px] py-[5px] px-[11px] tracking-[0.01em]">
                          {x.sets}
                        </span>
                      </div>
                      <div className="text-[11px] text-text-faint italic mt-3 leading-[1.5]">
                        {x.note}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mx-4 mb-[30px] py-[15px] px-4 bg-surface2 border-l-4 border-accent">
              <div className="text-accent font-extrabold uppercase tracking-[0.05em] text-[12px] mb-1.5">
                Day note
              </div>
              <div className="text-[12px] text-text-dim leading-[1.6]">
                {d.tip}
              </div>
            </div>
          </div>
        ) : (
          /* ── Rest day body ───────────────────────── */
          <div className="pt-12 px-6 pb-16 text-center w-full">
            <div className="text-[46px] leading-none text-accent font-black">
              Z
            </div>
            <div className="font-black uppercase tracking-[0.02em] text-[24px] text-text mt-3.5">
              Rest Day
            </div>
            {isToday && (
              <div className="inline-block text-[11px] text-accent-ink bg-accent mt-2.5 font-extrabold py-1 px-2.5 tracking-[0.04em] uppercase">
                Today is your day off
              </div>
            )}
            <div className="text-[13px] text-text-dim leading-[1.6] mt-2.5 max-w-[260px] mx-auto">
              Recovery is when muscle is actually built. Sleep well, eat
              protein, walk if you like — then come back stronger.
            </div>
          </div>
        )}

        {/* ── Week summary + reset ───────────────────── */}
        <div className="mx-4 mb-[26px] p-4 bg-surface border border-border rounded-[var(--radius-card)]">
          <div className="flex items-center justify-between gap-3">
            <div className="text-[11px] font-extrabold tracking-[0.08em] uppercase text-text-dim">
              This week
            </div>
            <div className="text-[12px] font-extrabold text-text">
              <span className="text-accent">{daysComplete}</span> / {daysTotal}{" "}
              days
            </div>
          </div>
          <div className="h-[7px] bg-surface2 rounded-full mt-[11px] overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-[width] duration-300"
              style={{ width: `${weekPct}%` }}
            />
          </div>
          {weekDone && (
            <div className="mt-3 text-[12px] text-accent font-bold uppercase tracking-[0.03em]">
              Week complete — nice work.
            </div>
          )}

          {!confirming ? (
            <button
              onClick={() => setConfirming(true)}
              className="mt-3.5 w-full p-3 bg-transparent border border-border rounded-[var(--radius-sm)] text-text-dim text-[13px] font-bold uppercase tracking-[0.04em] cursor-pointer flex items-center justify-center gap-2"
            >
              ↻ Start new week
            </button>
          ) : (
            <div className="mt-3.5">
              <div className="text-[12px] text-text-dim leading-[1.5] mb-[11px]">
                Clear all check-offs and start{" "}
                <span className="text-text font-bold">Week {weekNum + 1}</span>{" "}
                fresh?
              </div>
              <div className="flex gap-[9px]">
                <button
                  onClick={() => setConfirming(false)}
                  className="flex-1 p-3 bg-transparent border border-border rounded-[var(--radius-sm)] text-text-dim text-[13px] font-bold uppercase tracking-[0.03em] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={doReset}
                  className="flex-1 p-3 bg-accent border-none rounded-[var(--radius-sm)] text-accent-ink text-[13px] font-extrabold uppercase tracking-[0.03em] cursor-pointer"
                >
                  Reset week
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Exercise image ─────────────────────────────────────────
function ExerciseImage({ src, alt }: { src?: string; alt: string }) {
  if (!src) {
    return (
      <div className="w-full h-[170px] bg-surface2 flex items-center justify-center text-[12px] text-text-faint uppercase tracking-[0.06em]">
        No GIF yet
      </div>
    );
  }
  return (
    <img
      src={`/${src}`}
      alt={alt}
      className="block w-full h-[170px] object-cover bg-surface2"
    />
  );
}
