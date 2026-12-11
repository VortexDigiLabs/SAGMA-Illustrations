import { useState } from "react";
import { SITE } from "../data/site";
import { cn } from "../utils/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={SITE.iconUrl}
      alt="SAGMA logo"
      className={cn("h-12 w-12 object-contain", className)}
      draggable={false}
    />
  );
}

/** Horizontal SAGMA lockup. Uses public/assets/sagma-logo.png, with a built-in fallback if that file is missing. */
export function LogoLockup({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={SITE.logoUrl}
        alt="SAGMA – Southern African Grain Milling Academy"
        className={cn("h-10 w-auto object-contain sm:h-11", className)}
        onError={() => setFailed(true)}
        draggable={false}
      />
    );
  }

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-10 w-10" />
      <span className="flex flex-col leading-none text-[#3b2a1a]">
        <span className="text-xl font-bold tracking-[0.14em]">SAGMA</span>
        <span className="mt-1 hidden text-[9px] font-medium tracking-wide sm:block">
          Southern African Grain Milling Academy
        </span>
      </span>
    </span>
  );
}
