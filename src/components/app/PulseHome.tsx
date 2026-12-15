"use client";

import React, { useEffect, useRef, useState } from "react";
import { BadgeCheck, Flame, Heart, Inbox, Play, SlidersHorizontal, Sparkles, UserRound, Video, Wallet, X, Zap } from "lucide-react";
import { topicById, type SampleGuide } from "@/lib/frze-data";
import { CORAL, GuidePhoto, PHONE_WIDTH } from "./phone";

/**
 * The app's home screen: one full-height guide card at a time. Drag it left
 * for the next guide or right to open the profile; the four buttons do the
 * same without dragging. Distances, timings and colours are the app's.
 */

type Exit = "left" | "right" | "flame";

const SWIPE = 125;
const EXIT_MS: Record<Exit, number> = { left: 440, right: 280, flame: 1250 };
const PASS = "#FF3366";
const GO = "#10B981";
const FLAME = "#F59E0B";

export function PulseHome({
  guides,
  index,
  onIndex,
  filtersActive,
  onFilter,
  onWallet,
  onOpen,
  onVoice,
  onVoiceNote,
}: {
  guides: SampleGuide[];
  /** How many cards have been passed. Kept by the parent so the deck stays put between screens. */
  index: number;
  onIndex: (n: number) => void;
  filtersActive: boolean;
  onFilter: () => void;
  onWallet: () => void;
  onOpen: (g: SampleGuide) => void;
  onVoice: (g: SampleGuide) => void;
  onVoiceNote: (g: SampleGuide) => void;
}) {
  const [dx, setDx] = useState(0);
  const [held, setHeld] = useState(false);
  const [exit, setExit] = useState<Exit | null>(null);
  const start = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const top = guides.length ? guides[index % guides.length] : null;

  const leave = (kind: Exit) => {
    if (exit || !top) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHeld(false);
    setExit(kind);
    timer.current = setTimeout(
      () => {
        setExit(null);
        setDx(0);
        onIndex(index + 1);
        if (kind === "right") onOpen(top);
      },
      calm ? 0 : EXIT_MS[kind]
    );
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (exit || (e.pointerType === "mouse" && e.button !== 0)) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    // The phone is scaled down, so turn screen pixels back into app pixels.
    const scale = e.currentTarget.parentElement!.getBoundingClientRect().width / PHONE_WIDTH;
    const moved = (e.clientX - s.x) / scale;
    if (!s.moved) {
      if (Math.abs(moved) < 7) return;
      s.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setHeld(true);
    }
    setDx(moved);
  };
  const onUp = () => {
    const s = start.current;
    start.current = null;
    if (!s?.moved) return;
    if (dx < -SWIPE) leave("left");
    else if (dx > SWIPE) leave("right");
    else {
      setHeld(false);
      setDx(0);
    }
  };
  const onCancel = () => {
    start.current = null;
    setHeld(false);
    setDx(0);
  };

  const x = exit === "left" ? -PHONE_WIDTH * 1.4 : exit ? PHONE_WIDTH * 1.4 : dx;
  const pull = exit && exit !== "flame" ? 1 : Math.min(1, Math.abs(dx) / SWIPE);
  const way = exit === "flame" ? 0 : Math.sign(x);
  const progress = exit ? 1 : pull;
  const ease = exit
    ? `transform ${EXIT_MS[exit]}ms ${exit === "flame" ? "cubic-bezier(0.65,0,0.35,1)" : "cubic-bezier(0.33,1,0.68,1)"}`
    : held
      ? "none"
      : "transform 300ms cubic-bezier(0.34,1.4,0.64,1)";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#08090E]">
      <div className="absolute inset-x-[16px] top-[36px] flex items-center justify-between">
        <button
          type="button"
          onClick={onFilter}
          aria-label={filtersActive ? "Filters, active" : "Filters"}
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[12px] border border-white/[0.14] bg-white/10"
        >
          <SlidersHorizontal className="h-[20px] w-[20px]" style={{ color: filtersActive ? CORAL : "#fff" }} />
        </button>
        <button type="button" onClick={onWallet} aria-label="Wallet" className="flex h-[44px] w-[44px] cursor-pointer items-center justify-end">
          <Wallet className="h-[29px] w-[29px] text-[#EF4444]" />
        </button>
      </div>

      {!top ? (
        <div className="absolute inset-x-[5px] bottom-[71px] top-[88px] flex flex-col items-center justify-center rounded-[22px] bg-[#101018] text-center">
          <Inbox className="h-[34px] w-[34px] text-white/40" />
          <p className="mt-[14px] text-[16px] font-semibold">No users found</p>
          <button type="button" onClick={onFilter} className="mt-[10px] cursor-pointer text-[13.5px] font-semibold" style={{ color: CORAL }}>
            Change the filters
          </button>
        </div>
      ) : (
        <div className="absolute inset-x-[5px] bottom-[71px] top-[88px]">
          {[1, 0].map((offset) => {
            const n = index + offset;
            const g = guides[n % guides.length];
            const isTop = offset === 0;
            const scale = isTop ? 1 : 0.94 + 0.06 * progress;
            return (
              <div
                key={n}
                onPointerDown={isTop ? onDown : undefined}
                onPointerMove={isTop ? onMove : undefined}
                onPointerUp={isTop ? onUp : undefined}
                onPointerCancel={isTop ? onCancel : undefined}
                aria-hidden={isTop ? undefined : true}
                className={`absolute inset-0 overflow-hidden rounded-[22px] bg-[#101018] ${
                  isTop ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""
                }`}
                style={{
                  transform: isTop
                    ? `translate3d(${x}px, ${exit === "flame" ? -24 : 0}px, 0) rotate(${Math.max(-0.42, Math.min(0.42, (x / PHONE_WIDTH) * 0.28 * (exit ? 1.2 : 1)))}rad)`
                    : `scale(${scale})`,
                  transition: isTop ? ease : held ? "none" : "transform 300ms ease-out",
                }}
              >
                <GuideCard guide={g} onVoiceNote={isTop ? () => onVoiceNote(g) : undefined} />
                {isTop ? (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[22px] border-2"
                      style={{ borderColor: way < 0 ? PASS : way > 0 ? GO : exit ? FLAME : "transparent", opacity: exit ? 1 : pull }}
                    />
                    <Stamp way={exit === "flame" ? "flame" : way < 0 ? "pass" : way > 0 ? "go" : null} strength={progress} />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-black" style={{ opacity: 0.45 * (1 - progress), transition: held ? "none" : "opacity 300ms" }} />
                )}
              </div>
            );
          })}
        </div>
      )}

      {top && (
        <div className="pointer-events-none absolute inset-x-[15px] bottom-[78px] flex h-[68px] items-center justify-evenly">
          <ActionButton
            label="Next guide"
            onClick={() => leave("left")}
            pull={exit === "flame" ? 0 : way < 0 ? progress : -progress * Math.abs(way)}
            className="h-[52px] w-[52px] rounded-full"
            border={PASS}
          >
            <X className="h-[22px] w-[22px]" style={{ color: way < 0 && progress > 0.5 ? "#1b1b26" : PASS }} strokeWidth={2.4} />
          </ActionButton>
          <button
            type="button"
            onClick={() => { if (!exit) onOpen(top); }}
            aria-label={`Open ${top.name}'s profile`}
            className="pointer-events-auto flex h-[62px] w-[62px] cursor-pointer items-center justify-center rounded-[22px] shadow-[0_5px_0_rgba(130,40,50,0.75),0_10px_22px_rgba(255,59,112,0.3)] transition-[transform,opacity] duration-200 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FF5757, #FF3B70 55%, #C026D3)",
              opacity: way === 0 ? 1 : 1 - progress,
              transform: `scale(${way === 0 ? 1 : 1 - 0.3 * progress})`,
            }}
          >
            <Video className="h-[26px] w-[26px]" strokeWidth={2.3} />
          </button>
          <ActionButton
            label="Send a flame and see the next guide"
            onClick={() => leave("flame")}
            pull={exit === "flame" ? 0.4 : -progress * Math.abs(way)}
            className="h-[50px] w-[50px] rounded-[16px]"
            border={FLAME}
          >
            <Flame className="h-[22px] w-[22px]" style={{ color: FLAME }} strokeWidth={2.2} />
          </ActionButton>
          <ActionButton
            label={`Voice call ${top.name}`}
            onClick={() => { if (!exit) onVoice(top); }}
            pull={way > 0 ? progress : -progress * Math.abs(way)}
            className="h-[52px] w-[52px] rounded-full"
            border={GO}
          >
            <Heart className="h-[22px] w-[22px]" style={{ color: GO, fill: GO }} />
          </ActionButton>
        </div>
      )}
    </div>
  );
}

function GuideCard({ guide, onVoiceNote }: { guide: SampleGuide; onVoiceNote?: () => void }) {
  return (
    <>
      <GuidePhoto src={guide.photo} className="absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[250px]"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.94), rgba(0,0,0,0.78) 42%, rgba(0,0,0,0.42) 74%, transparent)" }}
      />
      <div className="absolute inset-x-[14px] bottom-[76px]">
        <div className="flex items-center gap-[7px]">
          <p className="truncate text-[22px] font-bold leading-[1.3] tracking-[-0.2px]">{guide.name}</p>
          <BadgeCheck className="h-[20px] w-[20px] shrink-0 fill-[#38BDF8] text-[#0b1220]" />
          <button
            type="button"
            tabIndex={onVoiceNote ? undefined : -1}
            onClick={onVoiceNote}
            className="ml-[2px] flex shrink-0 cursor-pointer items-center gap-[5px] rounded-[16px] border border-white/20 bg-[#141522]/85 py-[4px] pl-[8px] pr-[9px] text-[10px] font-semibold"
          >
            <span className="flex h-[15px] w-[15px] items-center justify-center rounded-full bg-[#FF5238]">
              <Play className="h-[8px] w-[8px] fill-white" />
            </span>
            <span aria-hidden="true" className="flex items-center gap-[2px]">
              {[0, 1, 2, 3, 4, 5].map((b) => (
                <span key={b} className="h-[6px] w-[2.2px] rounded-full bg-[#2DD4BF]" />
              ))}
            </span>
            Voice note
          </button>
        </div>
        <p className="mt-[5px] line-clamp-2 text-[11.5px] leading-[1.35] text-white/95">&ldquo;{guide.tagline}&rdquo;</p>
        <div className="mt-[8px] flex gap-[6px] overflow-hidden">
          {guide.topics.slice(0, 2).map((t) => (
            <span key={t} className="flex shrink-0 items-center gap-[4px] whitespace-nowrap rounded-[8px] border border-white/20 bg-[#1B1B26]/80 px-[8px] py-[4px] text-[11px] font-semibold">
              <Sparkles className="h-[11px] w-[11px]" />
              {topicById(t)?.filterLabel ?? t}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

/** The big mark that appears on the card while it is being dragged. */
function Stamp({ way, strength }: { way: "pass" | "go" | "flame" | null; strength: number }) {
  if (!way) return null;
  const common = { opacity: strength, transform: `scale(${0.6 + 0.4 * strength})` };
  if (way === "pass") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute right-[18px] top-[28px] h-[155px] w-[155px]" style={common}>
        <div className="absolute inset-0 rotate-[18deg] drop-shadow-[4px_7px_0_rgba(140,20,50,0.75)]">
          <span className="absolute left-[63px] top-0 h-[155px] w-[28px] rotate-45 rounded-[12px]" style={{ background: PASS }} />
          <span className="absolute left-[63px] top-0 h-[155px] w-[28px] -rotate-45 rounded-[12px]" style={{ background: PASS }} />
        </div>
      </div>
    );
  }
  const Icon = way === "go" ? Heart : Flame;
  const color = way === "go" ? GO : FLAME;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-[26px] top-[36px]" style={common}>
      <Icon className="h-[140px] w-[140px] -rotate-[18deg]" style={{ color, fill: color, filter: `drop-shadow(0 8px 18px ${color}80)` }} />
    </div>
  );
}

/** `pull` runs from -1 (another action is being dragged: fade away) to 1 (this one is: light up). */
function ActionButton({
  label,
  onClick,
  pull,
  border,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  pull: number;
  border: string;
  className: string;
  children: React.ReactNode;
}) {
  const lit = Math.max(0, pull);
  const faded = Math.max(0, -pull);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`pointer-events-auto flex cursor-pointer items-center justify-center border-[1.5px] transition-[transform,opacity,background-color] duration-200 active:scale-95 ${className}`}
      style={{
        borderColor: `${border}8C`,
        backgroundColor: lit > 0.5 ? "#E4E4EA" : "#13141C",
        opacity: 1 - faded,
        transform: `scale(${1 + 0.08 * lit - 0.3 * faded})`,
      }}
    >
      {children}
    </button>
  );
}

export type Tab = "discover" | "history" | "me";

/** The floating capsule at the bottom of the app's three main tabs. */
export function NavCapsule({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const tabs = [
    { id: "discover", label: "Discover", Icon: Zap },
    { id: "history", label: "Call history", Icon: Video },
    { id: "me", label: "Profile", Icon: UserRound },
  ] as const;
  return (
    <div
      role="group"
      aria-label="App tabs"
      className="absolute inset-x-[20px] bottom-[10px] z-10 flex h-[56px] items-center justify-around rounded-full border border-white/[0.16] bg-[#161720]/85 px-[8px] backdrop-blur-lg"
    >
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onTab(id)}
          aria-label={label}
          aria-current={tab === id ? "page" : undefined}
          className={`flex h-[44px] w-[72px] cursor-pointer items-center justify-center rounded-full transition-colors ${
            tab === id ? "bg-[#324668] text-white" : "text-white/85"
          }`}
        >
          <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
        </button>
      ))}
    </div>
  );
}
