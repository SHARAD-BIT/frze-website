"use client";

import React, { useEffect, useRef } from "react";
import { ChevronLeft, EllipsisVertical, Flag, Globe, Loader2, Phone, Share2, Sparkles, UserX, Video } from "lucide-react";
import { CORAL } from "./phone";

/**
 * A guide's profile as the app draws it: photo behind, a sheet that slides up
 * over it as you scroll. Used by the app preview and by the profile builder on
 * the "Become a guide" page, so both always show the same screen.
 */

export interface ProfileView {
  name: string;
  city?: string;
  tagline: string;
  bio: string;
  topics: string[];
  languages: string[];
  voice: string;
  video: string;
}

export function ProfileScreen({
  profile,
  photo,
  connecting = null,
  raised = false,
  onBack,
  onShare,
  onMenu,
  onVoice,
  onVideo,
}: {
  profile: ProfileView;
  /** Drawn behind the sheet. Without it the app shows the name's first letter on coral. */
  photo?: React.ReactNode;
  connecting?: "voice" | "video" | null;
  /** Start with the sheet already pulled up over the photo. */
  raised?: boolean;
  onBack?: () => void;
  onShare?: () => void;
  onMenu?: () => void;
  onVoice?: () => void;
  onVideo?: () => void;
}) {
  const p = profile;
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (raised && scroller.current) scroller.current.scrollTop = 228;
  }, [raised]);
  const initial = (Array.from(p.name.trim())[0] ?? "Y").toUpperCase();
  return (
    <div className="absolute inset-0 bg-[#09090D]">
      <div className="absolute inset-x-px top-0 h-[420px] overflow-hidden bg-[#CC3346]">
        {photo ?? (
          <span aria-hidden="true" className="absolute inset-x-0 top-[158px] text-center text-[72px] font-bold leading-none text-white/75">
            {initial}
          </span>
        )}
      </div>

      <div ref={scroller} className="no-scrollbar absolute inset-0 overflow-y-auto">
        <div className="pointer-events-none h-[369px]" />
        <div className="relative min-h-[778px] rounded-t-[38px] bg-[#09090D] px-[20px] pb-[36px] pt-[14px]">
          <span aria-hidden="true" className="mx-auto block h-[5px] w-[50px] rounded-full bg-white/20" />
          <p className="mt-[20px] break-words text-[26px] font-medium uppercase leading-[1.25] tracking-[-0.3px]">{p.name}</p>
          {p.city && (
            <p className="mt-[4px] flex items-center gap-[6px] text-[11px] font-medium uppercase tracking-[2px] text-white/55">
              <Globe className="h-[12px] w-[12px]" style={{ color: CORAL }} />
              {p.city}
            </p>
          )}

          <div className="mt-[14px] grid grid-cols-2 gap-[10px]">
            <RateButton kind="Voice call" rate={p.voice} busy={connecting === "voice"} onClick={onVoice}>
              <Phone className="h-[18px] w-[18px] fill-white" strokeWidth={1.5} />
            </RateButton>
            <RateButton kind="Video call" rate={p.video} busy={connecting === "video"} onClick={onVideo} solid>
              <Video className="h-[19px] w-[19px] fill-white" strokeWidth={1.5} />
            </RateButton>
          </div>

          <Card className="relative mt-[26px] overflow-hidden">
            <p className="text-[9.5px] font-medium tracking-[2px]" style={{ color: CORAL }}>ADVICE STYLE</p>
            <p className="mt-[8px] text-[16.5px] font-medium leading-[1.4]">&ldquo;{p.tagline}&rdquo;</p>
            <p className="mt-[9px] text-[12.5px] leading-[1.45] text-white/60">{p.bio}</p>
            <Sparkles aria-hidden="true" className="absolute bottom-[8px] right-[8px] h-[32px] w-[32px] text-white/[0.09]" />
          </Card>

          <Card className="mt-[14px]">
            <p className="flex items-center gap-[8px] text-[9.5px] font-medium tracking-[2px] text-white/60">
              <span className="h-[6px] w-[6px] rounded-full" style={{ background: CORAL }} />
              TOPICS &amp; EXPERTISE
            </p>
            <div className="mt-[10px] flex flex-wrap gap-[7px]">
              {p.topics.length ? (
                p.topics.map((t) => (
                  <span key={t} className="rounded-[11px] border border-white/15 bg-[#1E1E25] px-[11px] py-[6px] text-[12px] font-medium">{t}</span>
                ))
              ) : (
                <span className="text-[12px] text-white/50">No topics chosen yet</span>
              )}
            </div>
            <div className="my-[13px] h-px bg-white/[0.08]" />
            <p className="flex items-center gap-[7px] text-[9.5px] font-medium tracking-[2px] text-white/60">
              <Globe className="h-[12px] w-[12px] text-[#2DD4BF]" />
              LANGUAGES SPOKEN
            </p>
            <div className="mt-[10px] flex flex-wrap gap-[7px]">
              {p.languages.length ? (
                p.languages.map((l) => (
                  <span key={l} className="rounded-[10px] border border-[#2DD4BF]/35 bg-[#2DD4BF]/[0.12] px-[11px] py-[6px] text-[10.5px] font-medium uppercase tracking-[0.5px] text-[#2DD4BF]">{l}</span>
                ))
              ) : (
                <span className="text-[12px] text-white/50">No languages chosen yet</span>
              )}
            </div>
          </Card>

          <p className="mt-[28px] border-t border-white/[0.08] pt-[18px] text-[12px] font-medium tracking-[1.5px]">REVIEWS (0)</p>
          <p className="mt-[8px] text-[12.5px] text-white/55">No reviews yet</p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-[16px] top-[42px] flex justify-between">
        <TopButton label="Back" onClick={onBack}><ChevronLeft className="h-[20px] w-[20px]" strokeWidth={2.4} /></TopButton>
        <span className="flex gap-[10px]">
          <TopButton label="Share profile" onClick={onShare}><Share2 className="h-[19px] w-[19px]" /></TopButton>
          <TopButton label="More options" onClick={onMenu}><EllipsisVertical className="h-[20px] w-[20px]" strokeWidth={2.4} /></TopButton>
        </span>
      </div>
    </div>
  );
}

const Card = ({ className = "", children }: { className?: string; children: React.ReactNode }) => (
  <div className={`rounded-[22px] border border-white/[0.09] bg-[#121217] p-[15px] ${className}`}>{children}</div>
);

/** A button when it does something, plain artwork when it does not (the profile builder). */
function TopButton({ label, onClick, children }: { label: string; onClick?: () => void; children: React.ReactNode }) {
  const look = "flex h-[44px] w-[44px] items-center justify-center rounded-[18px] border border-white/15 bg-[#1a0a0e]/55";
  if (!onClick) return <span aria-hidden="true" className={look}>{children}</span>;
  return (
    <button type="button" onClick={onClick} aria-label={label} className={`pointer-events-auto cursor-pointer ${look}`}>
      {children}
    </button>
  );
}

function RateButton({
  kind,
  rate,
  busy,
  solid = false,
  onClick,
  children,
}: {
  kind: string;
  rate: string;
  busy: boolean;
  solid?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const look = `flex h-[54px] items-center justify-center gap-[9px] rounded-[22px] text-[14px] font-medium ${
    solid ? "" : "border border-white/25 bg-[#1E1E22]"
  }`;
  const inner = busy ? (
    <>
      <Loader2 className="h-[18px] w-[18px] animate-spin" />
      CONNECTING...
    </>
  ) : (
    <>
      {children}
      <span className="sr-only">{kind}: </span>
      {rate}
    </>
  );
  const style = solid ? { background: CORAL } : undefined;
  if (!onClick) return <div className={look} style={style}>{inner}</div>;
  return (
    <button type="button" onClick={onClick} className={`cursor-pointer ${look}`} style={style}>
      {inner}
    </button>
  );
}

/** The three-dot menu: a sheet from the bottom with the two safety actions. */
export function ProfileMenu({ onClose, onReport, onBlock }: { onClose: () => void; onReport: () => void; onBlock: () => void }) {
  return (
    <div className="fade-in absolute inset-0 z-20 flex items-end bg-black/60" onClick={onClose}>
      <div className="sheet-up w-full rounded-t-[34px] bg-[#12131C] px-[20px] pb-[34px] pt-[18px]" onClick={(e) => e.stopPropagation()}>
        <span aria-hidden="true" className="mx-auto mb-[20px] block h-[5px] w-[48px] rounded-full bg-white/20" />
        {[
          { label: "Report this User", Icon: Flag, run: onReport },
          { label: "Block this Expert", Icon: UserX, run: onBlock },
        ].map(({ label, Icon, run }) => (
          <button
            key={label}
            type="button"
            onClick={run}
            className="mt-[12px] flex h-[66px] w-full cursor-pointer items-center gap-[14px] rounded-[18px] bg-[#1B1C27] px-[14px] text-[15px] font-medium text-[#FF4D4F]"
          >
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-[#FF4D4F]/15">
              <Icon className="h-[18px] w-[18px]" />
            </span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
