import { useMemo, useState } from "react";
import machinesData from "../data/machines.json";
import filters from "../data/filters.json";
import { getAvatarForCategory, SAGMA_AVATARS } from "../data/avatars";
import type { Machine } from "../types";
import { cn } from "../utils/cn";
import MachineCard from "./MachineCard";
import { CloseIcon, SearchIcon } from "./icons";

const machines = machinesData as Machine[];

interface Props {
  isSaved: (m: Machine) => boolean;
  onOpen: (m: Machine) => void;
}

const norm = (s: string | undefined) => (s ?? "").toLowerCase();

export default function Library({ isSaved, onOpen }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("All");

  const results = useMemo(() => {
    const q = norm(query).trim();
    const f = norm(filter);
    return machines.filter((m) => {
      const matchesFilter =
        f === "all" || norm(m.category) === f || norm(m.stage) === f;
      const matchesQuery =
        !q ||
        norm(m.name).includes(q) ||
        norm(m.code).includes(q) ||
        norm(m.category).includes(q) ||
        norm(m.stage).includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  const reset = () => {
    setQuery("");
    setFilter("All");
  };

  return (
    <section id="library" aria-label="Machine Library" className="scroll-mt-0">
      {/* Sticky control bar */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-surface/80 backdrop-blur-xl pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative block md:w-80 md:shrink-0">
              <span className="sr-only">Search machines</span>
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, code or category"
                className="w-full rounded-full border border-white/10 bg-surface-2 py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </label>

            <div
              role="group"
              aria-label="Filter machines"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-1 md:px-0"
            >
              {filters.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition",
                      active
                        ? "border-brand bg-brand text-white shadow-md shadow-brand/30"
                        : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                    )}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Warm SAGMA Instructors Banner */}
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        {filter === "All" ? (
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-surface-2/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <h2 className="text-base font-bold text-white">Your SAGMA milling instructors</h2>
              <p className="mt-0.5 text-sm text-slate-300">
                Each category is guided by a dedicated specialist. Select any filter above to meet
                them.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {SAGMA_AVATARS.map((av) => (
                <button
                  key={av.id}
                  onClick={() => setFilter(av.categories[0])}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-surface px-2.5 py-1.5 text-left hover:border-accent/60"
                  style={{ transition: "border-color 180ms ease-out" }}
                  title={`Filter by ${av.categories[0]}`}
                >
                  <img
                    src={av.image}
                    alt={av.name}
                    className="h-8 w-8 rounded-full bg-white object-cover object-top"
                  />
                  <span className="pr-1 text-xs font-semibold text-white">{av.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          (() => {
            const activeAvatar = getAvatarForCategory(filter);
            return (
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-accent/30 bg-brand-dark/50 p-4 sm:flex-row sm:items-center sm:p-5">
                <img
                  src={activeAvatar.image}
                  alt={activeAvatar.name}
                  className="h-16 w-16 shrink-0 rounded-full border-2 border-accent bg-white object-cover object-top shadow-md"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h2 className="text-base font-bold text-white">{activeAvatar.name}</h2>
                    <span className="text-xs font-medium text-accent">{activeAvatar.role}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    "{activeAvatar.greeting}"
                  </p>
                </div>
                <a
                  href={activeAvatar.characterSheetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-lg border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-[#212529]"
                  style={{ transition: "background-color 180ms ease-out, color 180ms ease-out" }}
                >
                  Character sheet ↗
                </a>
              </div>
            );
          })()
        )}
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6">
            {results.map((m) => (
              <MachineCard key={m.id} machine={m} offline={isSaved(m)} onOpen={onOpen} />
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
            <SearchIcon className="mb-4 h-8 w-8 text-slate-500" />
            <p className="text-lg font-semibold text-white">No machines found</p>
            <p className="mt-1 text-sm text-slate-400">Try a different search or filter.</p>
            <button
              onClick={reset}
              className="mt-5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-light hover:text-brand-dark"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
