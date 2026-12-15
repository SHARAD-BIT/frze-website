import React from "react";
import { Check, Wifi } from "lucide-react";

/**
 * Shared parts of the app preview. Every screen is drawn at the app's own
 * logical size (390 x 844) and scaled down to fit the frame, so sizes, radii
 * and spacing can be copied from the app one to one.
 */

export const PHONE_WIDTH = 390;
export const CORAL = "#FF5A5F";

export const clock = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export const rupees = (n: number, decimals = 0) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

/** "Dec 15, 2026 at 3:30 PM", the app's transaction date format. */
export function stamp(d: Date) {
  const date = d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return `${date} at ${time}`;
}

export function PhoneFrame({
  label,
  stageRef,
  children,
}: {
  label: string;
  stageRef?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="relative h-[calc(844px*var(--s)+18px)] w-[calc(390px*var(--s)+18px)] shrink-0 rounded-[46px] bg-[#0b0b12] p-[9px] shadow-[var(--shadow-pop)] ring-1 ring-white/10 [--s:calc(306/390)] max-[350px]:[--s:calc(264/390)] lg:[--s:calc(324/390)]"
    >
      <div className="relative h-full w-full overflow-hidden rounded-[37px] bg-black">
        <div
          ref={stageRef}
          className="absolute left-0 top-0 h-[844px] w-[390px] origin-top-left select-none overflow-hidden bg-black text-white [transform:scale(var(--s))]"
        >
          {children}
          <StatusBar />
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[34px] items-center justify-between px-[26px] pt-[4px] text-[13px] font-semibold text-white"
    >
      <span>9:41</span>
      <span className="absolute left-1/2 top-[10px] h-[17px] w-[17px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />
      <span className="flex items-center gap-[6px]">
        <Wifi className="h-[15px] w-[15px]" strokeWidth={2.4} />
        <span className="flex h-[12px] w-[22px] items-center rounded-[3.5px] border-[1.5px] border-white/80 p-[1.5px]">
          <span className="h-full w-[72%] rounded-[1px] bg-white" />
        </span>
      </span>
    </div>
  );
}

/** The app's short message at the top of the screen. */
export function Toast({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="status"
      className="fade-in pointer-events-none absolute inset-x-[20px] top-[46px] z-50 flex items-start gap-[10px] rounded-[18px] bg-white px-[16px] py-[13px] text-[13.5px] font-semibold leading-snug text-black shadow-2xl"
    >
      <Check className="mt-[1px] h-[17px] w-[17px] shrink-0 text-[#16A34A]" strokeWidth={3} />
      {children}
    </div>
  );
}

/** A sample guide's picture. `head` crops it to the face for round avatars. */
export function GuidePhoto({ src, head = false, className = "" }: { src: string; head?: boolean; className?: string }) {
  return (
    // The files are about 4 KB each, so there is nothing for the image optimizer to do.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      draggable={false}
      className={`pointer-events-none object-cover ${head ? "origin-[50%_37%] scale-[1.35]" : ""} ${className}`}
      style={head ? { objectPosition: "50% 37%" } : undefined}
    />
  );
}
