"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  Flag,
  Mic,
  MicOff,
  Phone,
  RefreshCw,
  ShieldCheck,
  Star,
  UserRound,
  UserX,
  Video,
  VideoOff,
  Volume2,
  X,
} from "lucide-react";
import { CORAL, clock } from "./phone";

export type CallMode = "voice" | "video";
export type CallPhase = "ringing" | "live" | "ended";

/** Shown before every call, on both the home card and the profile. */
export function SafetyPrompt({ mode, onCancel, onStart }: { mode: CallMode; onCancel: () => void; onStart: () => void }) {
  const Icon = mode === "voice" ? Phone : Video;
  return (
    <div className="fade-in absolute inset-0 z-30 flex items-center justify-center bg-black/70 px-[28px]">
      <div
        role="alertdialog"
        aria-label="Before you connect"
        className="sheet-up w-full rounded-[28px] border border-white/[0.08] bg-[#12131C] p-[22px] pt-[26px] text-center"
      >
        <span className="mx-auto flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#FF5A5F]/[0.18]" style={{ color: CORAL }}>
          <ShieldCheck className="h-[26px] w-[26px]" />
        </span>
        <p className="mt-[16px] text-[18px] font-medium">Before you connect</p>
        <p className="mt-[8px] text-[12.5px] leading-[1.5] text-white/65">
          Keep conversations in the app. For your safety, please don&apos;t share personal contact details or arrange to
          meet offline.
        </p>
        <div className="mt-[22px] grid grid-cols-[3fr_4fr] gap-[10px]">
          <button type="button" onClick={onCancel} className="h-[50px] cursor-pointer rounded-[16px] bg-[#25262F] text-[14px] font-medium text-white/85">
            Cancel
          </button>
          <button type="button" onClick={onStart} className="flex h-[50px] cursor-pointer items-center justify-center gap-[9px] rounded-[16px] text-[14px] font-medium" style={{ background: CORAL }}>
            <Icon className="h-[16px] w-[16px] fill-white" strokeWidth={1.5} />
            Start
          </button>
        </div>
      </div>
    </div>
  );
}

/** Hang-up handset, as on the app's red button. */
const HangUp = ({ size }: { size: number }) => (
  <Phone style={{ width: size, height: size }} className="rotate-[135deg]" strokeWidth={2} />
);

export function CallScreen({
  name,
  mode,
  phase,
  seconds,
  photo,
  avatar,
  onEnd,
  onReport,
  onBlock,
}: {
  name: string;
  mode: CallMode;
  phase: CallPhase;
  seconds: number;
  /** The other side's video. */
  photo: React.ReactNode;
  avatar: React.ReactNode;
  onEnd: () => void;
  onReport: () => void;
  onBlock: () => void;
}) {
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [panel, setPanel] = useState(false);
  const ended = phase === "ended";
  const onVideo = mode === "video" && phase === "live";
  const size = mode === "video" ? 50 : 58;

  return (
    <div className="absolute inset-0 bg-black">
      {onVideo && (
        <>
          <div className="absolute inset-0">{photo}</div>
          <div className="absolute inset-x-0 top-0 h-[130px] bg-gradient-to-b from-black/70 to-transparent" />
          <div className="absolute right-[18px] top-[132px] h-[205px] w-[153px] overflow-hidden rounded-[20px] border border-white/30 bg-[#14141b]">
            <span className="flex h-full items-center justify-center text-white/40">
              {cameraOff ? <VideoOff className="h-[30px] w-[30px]" /> : <UserRound className="h-[58px] w-[58px]" strokeWidth={1.5} />}
            </span>
            <span className="absolute bottom-[8px] left-[9px] text-[9.5px] font-semibold">YOU</span>
          </div>
        </>
      )}

      <div className="absolute inset-x-[16px] top-[42px] flex items-start justify-between">
        <button type="button" onClick={onEnd} disabled={ended} aria-label="End the call and go back" className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full bg-[#3A3A3C]">
          <ChevronLeft className="h-[20px] w-[20px]" strokeWidth={2.4} />
        </button>
        <div className="w-[258px] pt-[2px] text-center">
          {phase !== "ringing" && (
            <p className="rounded-full bg-[#2C2C2E]/90 py-[5px] text-[13px] font-medium tabular-nums leading-[20px]">
              {ended ? "CALL ENDED..." : clock(seconds)}
            </p>
          )}
          <p className={`text-[12px] font-medium uppercase tracking-[1.5px] text-white/65 ${phase === "ringing" ? "mt-[9px]" : "mt-[5px]"}`}>{name}</p>
        </div>
        <button type="button" onClick={() => setPanel((v) => !v)} disabled={ended} aria-label="Report or block" aria-expanded={panel} className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full bg-[#3A3A3C]">
          <Flag className="h-[18px] w-[18px]" />
        </button>
      </div>

      {!onVideo && (
        <div className="absolute inset-x-0 top-[187px] flex flex-col items-center text-center">
          <div className="relative h-[126px] w-[126px]">
            {!ended &&
              [0, 0.8, 1.6].map((d) => (
                <span key={d} aria-hidden="true" className="call-ring absolute inset-0 rounded-full border-[1.5px]" style={{ borderColor: CORAL, animationDelay: `${d}s` }} />
              ))}
            <div className="relative h-full w-full rounded-full border-[4px] bg-black p-[4px]" style={{ borderColor: CORAL }}>
              <div className="h-full w-full overflow-hidden rounded-full">{avatar}</div>
            </div>
          </div>
          <p className="mt-[24px] text-[30px] font-medium leading-[1.2] tracking-[-0.5px]">{name}</p>
          <p className={`mt-[13px] h-[16px] text-[10.5px] tracking-[4px] ${phase === "ringing" ? "blink-soft" : ""}`} style={{ color: CORAL }}>
            {phase === "ringing" ? "RINGING" : ended ? "CALL ENDED" : ""}
          </p>
          <p className="mt-[13px] text-[20px] text-white/85">{mode === "voice" ? "Audio Call" : "Video Call"}</p>
          {ended && <p className="mt-[30px] text-[21px] font-medium tabular-nums tracking-[1px]" style={{ color: CORAL }}>{clock(seconds)}</p>}
        </div>
      )}

      {panel && !ended && (
        <div className="sheet-up absolute inset-x-[16px] bottom-[138px] rounded-[24px] border border-white/[0.12] bg-[#1C1C1E] p-[16px] pb-[14px]">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium tracking-[1px] text-white/65">SOMETHING WRONG?</p>
            <button type="button" onClick={() => setPanel(false)} aria-label="Close" className="cursor-pointer text-white/65">
              <X className="h-[16px] w-[16px]" />
            </button>
          </div>
          {[
            { title: "Report this call", text: "Ends the call and sends it for review", Icon: Flag, run: onReport },
            { title: `Block ${name}`, text: "Ends the call and stops them contacting you", Icon: UserX, run: onBlock },
          ].map(({ title, text, Icon, run }) => (
            <button key={title} type="button" onClick={run} className="mt-[8px] flex w-full cursor-pointer items-center gap-[12px] py-[6px] text-left">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-white/[0.12]">
                <Icon className="h-[16px] w-[16px]" />
              </span>
              <span>
                <span className="block text-[13.5px] font-medium">{title}</span>
                <span className="block text-[10.5px] text-white/55">{text}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="absolute inset-x-[14px] bottom-[20px] flex h-[84px] items-center justify-evenly rounded-[30px] border border-white/[0.12] bg-black/90">
        <Control size={size} label={muted ? "Unmute" : "Mute"} on={muted} onClick={() => setMuted((v) => !v)}>
          {muted ? <MicOff className="h-[23px] w-[23px]" /> : <Mic className="h-[23px] w-[23px]" />}
        </Control>
        {mode === "video" && (
          <Control size={size} label={cameraOff ? "Turn camera on" : "Turn camera off"} on={cameraOff} onClick={() => setCameraOff((v) => !v)}>
            {cameraOff ? <VideoOff className="h-[22px] w-[22px]" /> : <Video className="h-[22px] w-[22px]" />}
          </Control>
        )}
        <Control size={size} label="Speaker" on={speaker} onClick={() => setSpeaker((v) => !v)}>
          <Volume2 className="h-[24px] w-[24px]" />
        </Control>
        {mode === "video" && (
          <Control size={size} label="Flip camera" onClick={() => undefined}>
            <RefreshCw className="h-[20px] w-[20px]" />
          </Control>
        )}
        <button type="button" onClick={onEnd} disabled={ended} aria-label="End call" className="flex cursor-pointer items-center justify-center rounded-full bg-[#FF3B30] disabled:opacity-60" style={{ width: size, height: size }}>
          <HangUp size={mode === "video" ? 24 : 27} />
        </button>
      </div>
    </div>
  );
}

function Control({
  size,
  label,
  on = false,
  onClick,
  children,
}: {
  size: number;
  label: string;
  on?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={on}
      className={`flex cursor-pointer items-center justify-center rounded-full border border-white/15 transition-colors ${on ? "bg-white text-black" : "bg-[#1C1C1E]"}`}
      style={{ width: size, height: size }}
    >
      {children}
    </button>
  );
}

export function RatingSheet({ name, onSubmit, onSkip, onBlock }: { name: string; onSubmit: () => void; onSkip: () => void; onBlock: () => void }) {
  const [stars, setStars] = useState(0);
  return (
    <div className="absolute inset-0 flex items-end bg-black">
      <div className="sheet-up w-full rounded-t-[38px] border-t border-[#FF5A5F]/25 bg-[#12131C] px-[25px] pb-[36px] pt-[13px] text-center">
        <span aria-hidden="true" className="mx-auto block h-[5px] w-[44px] rounded-full bg-white/15" />
        <p className="mt-[24px] text-[20px] font-medium">RATE YOUR CALL EXPERIENCE</p>
        <p className="mt-[5px] text-[13px] text-white/60">How was your session with {name}?</p>
        <div role="radiogroup" aria-label="Rating" className="mt-[26px] flex justify-center gap-[12px]">
          {[1, 2, 3, 4, 5].map((n) => {
            const on = n <= stars;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={stars === n}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onClick={() => setStars(n)}
                className={`flex h-[54px] w-[54px] cursor-pointer items-center justify-center rounded-[18px] border transition-colors ${
                  on ? "border-[#FF5A5F]/60 bg-[#FF5A5F]/30" : "border-white/[0.08] bg-[#191A23]"
                }`}
              >
                <Star className="h-[26px] w-[26px]" style={on ? { color: CORAL, fill: CORAL } : { color: "rgba(255,255,255,0.35)" }} />
              </button>
            );
          })}
        </div>
        <textarea
          aria-label="Additional feedback (optional)"
          placeholder="Write additional feedback (optional)..."
          className="mt-[28px] block h-[88px] w-full resize-none select-text rounded-[20px] border border-white/[0.08] bg-[#171821] p-[14px] text-[13px] text-white placeholder:text-white/45"
        />
        <button
          type="button"
          disabled={stars === 0}
          onClick={onSubmit}
          className="mt-[24px] h-[53px] w-full cursor-pointer rounded-[20px] text-[14px] font-medium tracking-[0.5px] shadow-[3px_4px_0_#000] disabled:cursor-not-allowed disabled:opacity-45"
          style={{ background: CORAL }}
        >
          SUBMIT FEEDBACK
        </button>
        <button type="button" onClick={onSkip} className="mt-[24px] cursor-pointer text-[13.5px] font-medium text-white/60">
          Skip &amp; Continue
        </button>
        <button type="button" onClick={onBlock} className="mx-auto mt-[26px] flex cursor-pointer items-center gap-[7px] text-[12px] font-medium text-[#FF4D4F]">
          <UserX className="h-[14px] w-[14px]" />
          Block this User
        </button>
      </div>
    </div>
  );
}
