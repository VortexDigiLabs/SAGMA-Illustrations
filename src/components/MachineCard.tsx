import { useState } from "react";
import type { Machine } from "../types";
import { getAvatarForCategory } from "../data/avatars";
import { OfflinePinIcon, PlayIcon } from "./icons";

interface Props {
  machine: Machine;
  offline: boolean;
  onOpen: (m: Machine) => void;
}

export default function MachineCard({ machine, offline, onOpen }: Props) {
  const [imgFailed, setImgFailed] = useState(false);

  const metaLine = [machine.category, machine.code].filter(Boolean).join(" · ");
  const instructor = getAvatarForCategory(machine.category);

  return (
    <button
      onClick={() => onOpen(machine)}
      aria-label={`Open ${machine.name}`}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-2 text-left shadow-lg shadow-black/20 hover:-translate-y-1 hover:border-accent/50 focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      style={{
        transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease-out",
      }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-800">
        {!imgFailed && machine.thumbnailUrl ? (
          <img
            src={machine.thumbnailUrl}
            alt={machine.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover group-hover:scale-105 group-focus-visible:scale-105"
            style={{ transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-dark to-surface-2 text-white/30">
            <PlayIcon className="h-10 w-10" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        <div
          className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ transition: "opacity 200ms ease-out" }}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-xl backdrop-blur-md">
            <PlayIcon className="ml-0.5 h-6 w-6" />
          </span>
        </div>

        {machine.duration ? (
          <span className="absolute right-3 bottom-2.5 text-xs font-semibold tabular-nums text-white/95">
            {machine.duration}
          </span>
        ) : null}

        {offline ? (
          <span
            title="Saved for offline viewing"
            className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-xs font-bold text-[#212529]"
          >
            <OfflinePinIcon className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only">Offline</span>
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-base font-bold leading-snug text-white">{machine.name}</h3>
          {metaLine ? (
            <p className="text-xs font-medium tabular-nums text-accent">{metaLine}</p>
          ) : null}
          {machine.shortNote ? (
            <p className="line-clamp-2 text-sm leading-relaxed text-slate-300">
              {machine.shortNote}
            </p>
          ) : null}
        </div>

        {/* Assigned SAGMA Instructor */}
        <div className="flex items-center gap-2.5 border-t border-white/10 pt-2.5">
          <img
            src={instructor.image}
            alt={instructor.name}
            loading="lazy"
            className="h-7 w-7 rounded-full border border-accent/40 bg-white object-cover object-top"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white/90">{instructor.name}</p>
            <p className="truncate text-[11px] text-slate-400">{instructor.role}</p>
          </div>
        </div>
      </div>
    </button>
  );
}
