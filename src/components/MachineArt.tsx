import type { ReactElement } from "react";
import type { ArtKind } from "../data/portalMachines";

type Mode = "illustration" | "blueprint";

/** Procedural SVG machine visuals — studio render or cyan blueprint cutaway. */
export default function MachineArt({ kind, mode = "illustration", className = "" }: { kind: ArtKind; mode?: Mode; className?: string }) {
  const bp = mode === "blueprint";
  const body = bp ? "none" : "url(#steel)";
  const dark = bp ? "none" : "#9aa7ad";
  const stroke = bp ? "#0EA5E9" : "#7c8a90";
  const sw = bp ? 1.1 : 0.9;
  const inner = bp ? "#14B8A6" : "#5f6d73";
  const p = { fill: body, stroke, strokeWidth: sw, strokeLinejoin: "round" as const };
  const d = { fill: dark, stroke, strokeWidth: sw };
  const cut = bp ? { fill: "none", stroke: inner, strokeWidth: 0.9, strokeDasharray: "3 2" } : null;

  const shapes: Record<ArtKind, ReactElement> = {
    roller: (
      <g>
        <path d="M40 50 L100 35 L160 50 L160 112 L40 112 Z" {...p} />
        <path d="M40 50 L100 65 L160 50" {...p} />
        <rect x="55" y="68" width="90" height="34" rx="3" {...d} />
        <rect x="80" y="22" width="40" height="18" {...p} />
        <circle cx="62" cy="85" r="5" fill={bp ? "none" : "#334"} stroke={stroke} />
        <circle cx="138" cy="85" r="5" fill={bp ? "none" : "#334"} stroke={stroke} />
        {cut && <g {...cut}><circle cx="85" cy="85" r="12" /><circle cx="115" cy="85" r="12" /><path d="M100 40 V70" /></g>}
      </g>
    ),
    sifter: (
      <g>
        <rect x="45" y="30" width="110" height="80" rx="3" {...p} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={50 + i * 26.5} y="36" width="22" height="68" rx="2" {...d} />)}
        <path d="M40 30 H160 M60 110 V122 M140 110 V122" stroke={stroke} strokeWidth={sw} />
        <rect x="90" y="16" width="20" height="14" {...p} />
        {cut && <g {...cut}>{[50, 62, 74, 86, 98].map((y) => <path key={y} d={`M52 ${y} H148`} />)}</g>}
      </g>
    ),
    cylinder: (
      <g>
        <rect x="35" y="55" width="130" height="40" rx="20" {...p} />
        <ellipse cx="55" cy="75" rx="10" ry="20" {...d} />
        <rect x="88" y="35" width="24" height="20" {...p} />
        <path d="M50 95 L45 118 M150 95 L155 118 M120 95 V115 H140" stroke={stroke} strokeWidth={sw} fill="none" />
        {cut && <g {...cut}><path d="M60 75 H160" />{[75, 95, 115, 135].map((x) => <path key={x} d={`M${x} 62 L${x + 8} 88`} />)}</g>}
      </g>
    ),
    cyclone: (
      <g>
        <rect x="75" y="22" width="50" height="50" rx="2" {...p} />
        <path d="M75 72 L125 72 L106 112 L94 112 Z" {...p} />
        <rect x="92" y="112" width="16" height="10" {...d} />
        <path d="M125 35 H160 V48 H125" {...p} />
        <rect x="90" y="12" width="20" height="10" {...d} />
        {cut && <g {...cut}><path d="M100 30 C120 40 80 50 100 60 C120 70 85 80 100 100" /></g>}
      </g>
    ),
    hopper: (
      <g>
        <rect x="60" y="20" width="80" height="60" {...p} />
        <path d="M60 80 L140 80 L108 112 L92 112 Z" {...p} />
        {[30, 42, 54, 66].map((y) => <path key={y} d={`M60 ${y} H140`} stroke={stroke} strokeWidth={0.6} />)}
        <path d="M70 112 V124 M130 80 L135 124" stroke={stroke} strokeWidth={sw} />
        {cut && <g {...cut}><path d="M66 50 Q100 40 134 50" /><path d="M100 50 V105" /></g>}
      </g>
    ),
    hammer: (
      <g>
        <rect x="60" y="55" width="80" height="50" rx="4" {...p} />
        <path d="M80 55 L72 25 L128 25 L120 55 Z" {...p} />
        <rect x="140" y="68" width="30" height="26" rx="4" {...d} />
        <path d="M70 105 V118 H130 V105" stroke={stroke} strokeWidth={sw} fill="none" />
        {cut && <g {...cut}><circle cx="100" cy="80" r="18" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M100 80 L${100 + 16 * Math.cos((a * Math.PI) / 180)} ${80 + 16 * Math.sin((a * Math.PI) / 180)}`} />)}</g>}
      </g>
    ),
    conveyor: (
      <g>
        <rect x="25" y="62" width="150" height="26" rx="3" {...p} />
        <rect x="35" y="45" width="18" height="17" {...d} />
        <rect x="160" y="55" width="22" height="36" rx="3" {...d} />
        {[40, 80, 120, 160].map((x) => <path key={x} d={`M${x} 88 V115`} stroke={stroke} strokeWidth={sw} />)}
        {cut && <g {...cut}>{[40, 55, 70, 85, 100, 115, 130, 145].map((x) => <path key={x} d={`M${x} 66 V84`} />)}</g>}
      </g>
    ),
    scale: (
      <g>
        <path d="M75 20 H125 L118 45 H82 Z" {...p} />
        <rect x="70" y="50" width="60" height="40" rx="3" {...p} />
        <rect x="140" y="55" width="26" height="30" rx="2" {...d} />
        <path d="M70 90 L60 118 M130 90 L140 118 M88 90 L100 104 L112 90" stroke={stroke} strokeWidth={sw} fill="none" />
        {cut && <g {...cut}><rect x="62" y="60" width="6" height="16" /><rect x="132" y="60" width="6" height="16" /></g>}
      </g>
    ),
    bagger: (
      <g>
        <path d="M70 15 H130 L120 45 H80 Z" {...p} />
        <rect x="85" y="45" width="30" height="20" {...d} />
        <path d="M82 68 H118 L122 110 H78 Z" fill={bp ? "none" : "#e8dcc0"} stroke={stroke} strokeWidth={sw} />
        <rect x="40" y="110" width="120" height="10" {...p} />
        {cut && <g {...cut}><path d="M100 20 V60" /><path d="M94 25 L106 30 L94 35 L106 40 L94 45" /></g>}
      </g>
    ),
    lab: (
      <g>
        <rect x="50" y="45" width="100" height="60" rx="6" {...p} />
        <rect x="62" y="55" width="40" height="26" rx="2" fill={bp ? "none" : "#0f3d33"} stroke={stroke} strokeWidth={sw} />
        <circle cx="128" cy="68" r="10" {...d} />
        <rect x="45" y="105" width="110" height="8" {...p} />
        {cut && <g {...cut}><path d="M66 74 L76 64 L86 70 L98 58" /></g>}
      </g>
    ),
    box: (
      <g>
        <rect x="55" y="35" width="90" height="70" rx="4" {...p} />
        <rect x="65" y="45" width="35" height="25" {...d} />
        <rect x="110" y="45" width="25" height="40" rx="2" fill={bp ? "none" : "#0f3d33"} stroke={stroke} strokeWidth={sw} />
        <path d="M90 20 V35 M110 20 V35 M70 105 V118 M130 105 V118" stroke={stroke} strokeWidth={sw} />
        {cut && <g {...cut}><rect x="62" y="75" width="44" height="22" /></g>}
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 200 140" className={className} role="img" aria-label={`${kind} ${mode}`}>
      <defs>
        <linearGradient id="steel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f6f8f8" />
          <stop offset=".55" stopColor="#cfd8db" />
          <stop offset="1" stopColor="#a8b4b9" />
        </linearGradient>
        <pattern id="bpgrid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0 H0 V10" fill="none" stroke="#0EA5E9" strokeOpacity=".12" strokeWidth=".5" />
        </pattern>
      </defs>
      {bp && <rect width="200" height="140" fill="url(#bpgrid)" />}
      {!bp && <ellipse cx="100" cy="124" rx="70" ry="5" fill="#000" opacity=".08" />}
      {shapes[kind]}
    </svg>
  );
}
