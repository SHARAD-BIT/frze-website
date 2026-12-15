"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Check,
  ChevronLeft,
  Flag,
  Globe,
  Mic,
  MicOff,
  MoreVertical,
  Phone,
  PhoneCall,
  PhoneOff,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  SwitchCamera,
  UserRound,
  Video,
  VideoOff,
  Volume2,
  Wallet,
  Zap,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  EXAMPLE_RATES,
  LANGUAGES,
  SAMPLE_GUIDES,
  SITUATIONS,
  TOPICS,
  type SampleGuide,
} from "@/lib/frze-data";

/**
 * A working, tappable preview of the Frze Android app, built from the app's own
 * screens and strings (dark theme, Poppins, coral accent). It uses sample
 * profiles only: no photos, no real people, and no real call is ever placed.
 */

export type DemoScreen = "discover" | "filter" | "profile" | "call" | "rate" | "wallet";
type CallMode = "voice" | "video";
type CallPhase = "ringing" | "live" | "ended";

const CORAL = "#FF5A5F";
const AMOUNTS = [50, 100, 500, 750, 1000, 1500];

const topicLabel = (id: string) => TOPICS.find((t) => t.id === id)?.filterLabel ?? id;
const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function AppDemo({
  startAt = "discover",
  caption = true,
  className = "",
  onScreen,
}: {
  /** Screen to open on. Change the React `key` to restart the preview at another screen. */
  startAt?: DemoScreen;
  /** Show the "working preview with sample profiles" line under the phone. */
  caption?: boolean;
  className?: string;
  onScreen?: (screen: DemoScreen) => void;
}) {
  const [screen, setScreenState] = useState<DemoScreen>(startAt);
  const [topic, setTopic] = useState<string>("all");
  const [language, setLanguage] = useState<string>("all");
  const [situation, setSituation] = useState<string>("all");
  const [guide, setGuide] = useState<SampleGuide>(SAMPLE_GUIDES[0]);
  const [mode, setMode] = useState<CallMode>("voice");
  const [confirm, setConfirm] = useState<CallMode | null>(null);
  const [phase, setPhase] = useState<CallPhase>(startAt === "call" ? "live" : "ringing");
  const [seconds, setSeconds] = useState(startAt === "call" ? 47 : 0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);
  const [endNote, setEndNote] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [stars, setStars] = useState(0);
  const [balance, setBalance] = useState(500);
  const [amount, setAmount] = useState(500);
  const [toast, setToast] = useState<string | null>(null);

  const go = (next: DemoScreen) => {
    setScreenState(next);
    onScreen?.(next);
  };

  const guides = useMemo(
    () =>
      SAMPLE_GUIDES.filter(
        (g) => (topic === "all" || g.topics.includes(topic)) && (language === "all" || g.languages.includes(language))
      ),
    [topic, language]
  );
  const filtersActive = topic !== "all" || language !== "all" || situation !== "all";

  // Call lifecycle: ringing -> live (timer) -> ended -> rating sheet.
  useEffect(() => {
    if (screen !== "call") return;
    if (phase === "ringing") {
      const t = setTimeout(() => setPhase("live"), 2200);
      return () => clearTimeout(t);
    }
    if (phase === "live") {
      const t = setInterval(() => setSeconds((s) => s + 1), 1000);
      return () => clearInterval(t);
    }
    const t = setTimeout(() => {
      setSafetyOpen(false);
      if (endNote) {
        setToast(endNote);
        setEndNote(null);
        go("discover");
      } else {
        go("rate");
      }
    }, endNote ? 1900 : 1300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, phase]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const startCall = (m: CallMode) => {
    setMode(m);
    setConfirm(null);
    setMenuOpen(false);
    setSeconds(0);
    setMuted(false);
    setSpeaker(false);
    setCameraOff(false);
    setPhase("ringing");
    go("call");
  };

  const endCall = (note?: string) => {
    setEndNote(note ?? null);
    setPhase("ended");
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div
        className="relative h-[664px] w-[324px] shrink-0 rounded-[46px] bg-[#0b0b12] p-[9px] shadow-[var(--shadow-pop)] ring-1 ring-white/10"
        role="group"
        aria-label="Interactive preview of the Frze app"
      >
        <div className="relative isolate flex h-full w-full flex-col overflow-hidden rounded-[38px] bg-[#09090D] text-white select-none [transform:translateZ(0)]">
          {/* status bar */}
          <div className="flex h-8 shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold text-white/90">
            <span>9:41</span>
            <span className="h-[14px] w-[64px] rounded-full bg-black" aria-hidden="true" />
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-3 rounded-[2px] border border-white/70" />
            </span>
          </div>

          {/* ---------------- Discover ---------------- */}
          {screen === "discover" && (
            <div className="fade-in flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between px-4 pb-2 pt-1">
                <BrandLogo className="h-8 w-auto text-white" />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go("filter")}
                    aria-label="Filters"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10"
                  >
                    <SlidersHorizontal className="h-4 w-4" style={{ color: filtersActive ? CORAL : "#fff" }} />
                  </button>
                  <button
                    type="button"
                    onClick={() => go("wallet")}
                    aria-label={`Wallet, balance ${balance} rupees`}
                    className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-white/10 px-2.5 text-[11px] font-bold"
                  >
                    <Wallet className="h-4 w-4 text-[#EF4444]" />₹ {balance.toLocaleString("en-IN")}
                  </button>
                </div>
              </div>

              <div className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto px-4 pb-3">
                {[{ id: "all", filterLabel: "All" }, ...TOPICS].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTopic(t.id)}
                    className="shrink-0 cursor-pointer rounded-[14px] px-3 py-1.5 text-[11px] font-semibold transition-colors"
                    style={topic === t.id ? { background: CORAL, color: "#fff" } : { background: "#161822", color: "#c9c9d6" }}
                  >
                    {t.filterLabel}
                  </button>
                ))}
              </div>

              <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-24">
                {guides.length === 0 ? (
                  <p className="px-4 pt-16 text-center text-xs text-white/60">
                    No guide in this preview matches those filters.
                    <button type="button" onClick={() => { setTopic("all"); setLanguage("all"); setSituation("all"); }} className="mt-3 block w-full cursor-pointer font-bold" style={{ color: CORAL }}>
                      Reset filters
                    </button>
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    {guides.map((g) => (
                      <div
                        key={g.id}
                        className="relative flex h-[204px] flex-col justify-between overflow-hidden rounded-[22px] p-2.5"
                        style={{ background: `linear-gradient(150deg, ${g.tint[0]}, ${g.tint[1]})` }}
                      >
                        <button
                          type="button"
                          onClick={() => { setGuide(g); go("profile"); }}
                          aria-label={`Open ${g.name}'s profile`}
                          className="absolute inset-0 cursor-pointer"
                        />
                        <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-5 font-[family-name:var(--font-display)] text-[112px] italic leading-none text-white/25">
                          {g.initials}
                        </span>
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-black/85 to-transparent" />
                        <span className="pointer-events-none relative inline-flex w-fit items-center gap-1.5 rounded-full bg-black/55 px-2 py-1 text-[10px] font-bold backdrop-blur-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#27AE60]" />₹ {EXAMPLE_RATES.voice}/min
                        </span>
                        <div className="pointer-events-none relative">
                          <p className="flex items-center gap-1 text-[12px] font-extrabold uppercase italic leading-tight">
                            {g.name}
                            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#BEF264]" />
                          </p>
                          <p className="mt-1 line-clamp-2 text-[9.5px] leading-snug text-white/75">{g.tagline}</p>
                          <button
                            type="button"
                            onClick={() => { setGuide(g); setConfirm("voice"); }}
                            className="pointer-events-auto mt-2 flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white text-[11px] font-bold text-black"
                          >
                            <PhoneCall className="h-3.5 w-3.5" />
                            Call Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Talk Now + nav capsule */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 space-y-2 bg-gradient-to-t from-[#09090D] via-[#09090D]/95 to-transparent px-4 pb-4 pt-8">
                <button
                  type="button"
                  disabled={guides.length === 0}
                  onClick={() => { setGuide(guides[0]); setConfirm("voice"); }}
                  className="pointer-events-auto flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-3 py-2 text-left disabled:opacity-40"
                  style={{ background: `linear-gradient(90deg, ${CORAL}, #EC4899)` }}
                >
                  <Zap className="h-4 w-4 shrink-0 fill-white" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-extrabold leading-tight">Talk Now</span>
                    <span className="block truncate text-[9.5px] text-white/85">Match with an available guide for your topic</span>
                  </span>
                  <span className="rounded-full bg-black/25 px-2 py-0.5 text-[9px] font-extrabold">₹{EXAMPLE_RATES.voice}/MIN</span>
                </button>
                <div className="pointer-events-auto mx-auto flex h-12 items-center justify-around rounded-full border border-white/15 bg-[#161720]/90 px-2 backdrop-blur-md" aria-hidden="true">
                  <span className="flex h-9 w-14 items-center justify-center rounded-full bg-[#324668]"><Zap className="h-4 w-4" /></span>
                  <span className="flex h-9 w-14 items-center justify-center text-white/55"><Video className="h-4 w-4" /></span>
                  <span className="flex h-9 w-14 items-center justify-center text-white/55"><UserRound className="h-4 w-4" /></span>
                </div>
              </div>
            </div>
          )}

          {/* ---------------- Filters ---------------- */}
          {screen === "filter" && (
            <div className="sheet-up flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between px-4 pb-3 pt-1">
                <div className="flex items-center gap-2">
                  <RoundBack onClick={() => go("discover")} />
                  <p className="text-[15px] font-extrabold">Filters</p>
                </div>
                <button type="button" onClick={() => { setTopic("all"); setLanguage("all"); setSituation("all"); }} className="cursor-pointer rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold">
                  Reset
                </button>
              </div>
              <div className="no-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto px-3 pb-4">
                <FilterCard title="SITUATION" value={situation} onChange={setSituation} options={SITUATIONS.map((s) => ({ id: s, label: s }))} allLabel="All Situations" />
                <FilterCard title="LANGUAGE" value={language} onChange={setLanguage} options={LANGUAGES.map((l) => ({ id: l, label: l }))} allLabel="All Languages" />
                <FilterCard title="TOPIC" value={topic} onChange={setTopic} options={TOPICS.map((t) => ({ id: t.id, label: t.filterLabel }))} allLabel="All Topics" />
              </div>
              <div className="px-4 pb-5 pt-2">
                <button type="button" onClick={() => go("discover")} className="h-11 w-full cursor-pointer rounded-[26px] text-[13px] font-bold" style={{ background: CORAL }}>
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* ---------------- Profile ---------------- */}
          {screen === "profile" && (
            <div className="sheet-up no-scrollbar min-h-0 flex-1 overflow-y-auto">
              <div className="relative h-[190px] overflow-hidden" style={{ background: `linear-gradient(150deg, ${guide.tint[0]}, ${guide.tint[1]})` }}>
                <span aria-hidden="true" className="absolute -bottom-10 right-2 font-[family-name:var(--font-display)] text-[200px] italic leading-none text-white/25">
                  {guide.initials}
                </span>
                <div className="absolute inset-x-3 top-2 flex items-center justify-between">
                  <RoundBack onClick={() => { setMenuOpen(false); go("discover"); }} />
                  <span className="rounded-full bg-black/45 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.14em]">SAMPLE PROFILE</span>
                  <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-label="More options" aria-expanded={menuOpen} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/45">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
                {menuOpen && (
                  <div className="fade-in absolute right-3 top-12 z-10 w-44 overflow-hidden rounded-2xl border border-white/10 bg-[#161822] text-[11px] font-semibold">
                    <button type="button" onClick={() => { setMenuOpen(false); setToast("Report submitted."); }} className="block w-full cursor-pointer px-3.5 py-2.5 text-left hover:bg-white/5">Report this profile</button>
                    <button type="button" onClick={() => { setMenuOpen(false); setToast("Guide blocked."); go("discover"); }} className="block w-full cursor-pointer px-3.5 py-2.5 text-left text-[#FF6B6B] hover:bg-white/5">Block this guide</button>
                  </div>
                )}
              </div>
              <div className="-mt-6 relative rounded-t-[26px] bg-[#09090D] px-4 pb-6 pt-4">
                <p className="flex items-center gap-1.5 text-[20px] font-extrabold leading-tight tracking-tight">
                  {guide.name}
                  <BadgeCheck className="h-4 w-4 text-[#BEF264]" />
                </p>
                <p className="mt-1 flex items-center gap-1 text-[10px] font-bold tracking-[0.12em] text-white/60">
                  <Globe className="h-3 w-3" />
                  {guide.city.toUpperCase()}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setConfirm("voice")} className="flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[20px] border border-white/25 text-[12px] font-bold">
                    <Phone className="h-4 w-4" />₹{EXAMPLE_RATES.voice}/min
                  </button>
                  <button type="button" onClick={() => setConfirm("video")} className="flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[20px] text-[12px] font-bold" style={{ background: CORAL }}>
                    <Video className="h-4 w-4" />₹{EXAMPLE_RATES.video}/min
                  </button>
                </div>
                <ProfileBlock title="ADVICE STYLE">
                  <p className="text-[12px] font-semibold italic leading-snug">&ldquo;{guide.tagline}&rdquo;</p>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/70">{guide.bio}</p>
                </ProfileBlock>
                <ProfileBlock title="TOPICS & EXPERTISE">
                  <div className="flex flex-wrap gap-1.5">
                    {guide.topics.map((t) => (
                      <span key={t} className="rounded-lg bg-[#1B1B26] px-2 py-1 text-[10px] font-semibold text-white/85">{topicLabel(t)}</span>
                    ))}
                  </div>
                </ProfileBlock>
                <ProfileBlock title="LANGUAGES SPOKEN">
                  <div className="flex flex-wrap gap-1.5">
                    {guide.languages.map((l) => (
                      <span key={l} className="rounded-lg bg-[#2DD4BF]/12 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#2DD4BF]">{l}</span>
                    ))}
                  </div>
                </ProfileBlock>
                <ProfileBlock title="REVIEWS (0)">
                  <p className="text-[11px] text-white/55">No reviews yet</p>
                </ProfileBlock>
              </div>
            </div>
          )}

          {/* ---------------- Call ---------------- */}
          {screen === "call" && (
            <div className="fade-in relative flex min-h-0 flex-1 flex-col bg-black">
              <div className="flex items-center justify-between px-4 pt-1">
                <RoundBack onClick={() => endCall()} label="End and go back" />
                <span className="min-w-[72px] rounded-full bg-white/15 px-3 py-1.5 text-center text-[12px] font-bold tabular-nums">
                  {phase === "ringing" ? "..." : phase === "live" ? clock(seconds) : "CALL ENDED"}
                </span>
                <button type="button" onClick={() => setSafetyOpen(true)} disabled={phase === "ended"} aria-label="Report or block" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 disabled:opacity-40">
                  <Flag className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">{guide.name}</p>

              {mode === "video" && phase === "live" && (
                <div className="absolute right-3 top-[86px] flex h-[104px] w-[78px] items-center justify-center rounded-2xl border border-white/15 bg-[#161822]" aria-label="Your camera preview">
                  {cameraOff ? <VideoOff className="h-5 w-5 text-white/50" /> : <UserRound className="h-7 w-7 text-white/45" />}
                </div>
              )}

              <div className="flex flex-1 flex-col items-center justify-center pb-6">
                <div className="relative flex h-[116px] w-[116px] items-center justify-center">
                  {phase !== "ended" && [0, 0.8, 1.6].map((d) => (
                    <span key={d} className="call-ring absolute inset-0 rounded-full border-2" style={{ borderColor: CORAL, animationDelay: `${d}s` }} />
                  ))}
                  <span className="relative flex h-full w-full items-center justify-center rounded-full border-4 font-[family-name:var(--font-display)] text-[52px] italic" style={{ borderColor: CORAL, background: `linear-gradient(150deg, ${guide.tint[0]}, ${guide.tint[1]})` }}>
                    {guide.initials}
                  </span>
                </div>
                <p className="mt-6 text-[24px] font-extrabold tracking-tight">{guide.name}</p>
                {phase === "ringing" && <p className="blink-soft mt-2 text-[11px] font-bold tracking-[0.32em] text-white/70">RINGING</p>}
                {phase === "ended" && <p className="mt-2 text-[22px] font-extrabold tabular-nums" style={{ color: CORAL }}>{clock(seconds)}</p>}
                <p className="mt-2 text-[15px] text-white/75">{mode === "voice" ? "Audio Call" : "Video Call"}</p>
                {phase === "ended" && endNote && <p className="mx-8 mt-4 text-center text-[11px] leading-relaxed text-white/70">{endNote}</p>}
              </div>

              <div className="mx-4 mb-5 flex items-center justify-around rounded-[30px] bg-[#141418] px-3 py-3">
                <CallControl label={muted ? "Unmute" : "Mute"} active={muted} onClick={() => setMuted((v) => !v)}>
                  {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </CallControl>
                {mode === "video" && (
                  <CallControl label={cameraOff ? "Turn camera on" : "Turn camera off"} active={cameraOff} onClick={() => setCameraOff((v) => !v)}>
                    {cameraOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                  </CallControl>
                )}
                <CallControl label="Speaker" active={speaker} onClick={() => setSpeaker((v) => !v)}>
                  <Volume2 className="h-5 w-5" />
                </CallControl>
                {mode === "video" && (
                  <CallControl label="Flip camera" onClick={() => undefined}>
                    <SwitchCamera className="h-5 w-5" />
                  </CallControl>
                )}
                <button type="button" onClick={() => endCall()} disabled={phase === "ended"} aria-label="End call" className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#FF3B30] disabled:opacity-50">
                  <PhoneOff className="h-5 w-5" />
                </button>
              </div>

              {safetyOpen && phase !== "ended" && (
                <div className="fade-in absolute inset-0 flex items-end bg-black/60" onClick={() => setSafetyOpen(false)}>
                  <div className="sheet-up w-full rounded-t-[24px] bg-[#161822] p-4" onClick={(e) => e.stopPropagation()}>
                    <p className="text-[10px] font-extrabold tracking-[0.18em] text-white/60">SOMETHING WRONG?</p>
                    <button type="button" onClick={() => endCall("The call has ended and our team will review this report.")} className="mt-3 block w-full cursor-pointer rounded-2xl bg-white/5 px-3.5 py-3 text-left">
                      <span className="block text-[13px] font-bold">Report this call</span>
                      <span className="block text-[10.5px] text-white/60">Ends the call and sends it for review</span>
                    </button>
                    <button type="button" onClick={() => endCall("The call has ended and this person is blocked.")} className="mt-2 block w-full cursor-pointer rounded-2xl bg-white/5 px-3.5 py-3 text-left">
                      <span className="block text-[13px] font-bold text-[#FF6B6B]">Block {guide.name}</span>
                      <span className="block text-[10.5px] text-white/60">Ends the call and stops them contacting you</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ---------------- Rating ---------------- */}
          {screen === "rate" && (
            <div className="fade-in flex min-h-0 flex-1 flex-col justify-end bg-black/40">
              <div className="sheet-up rounded-t-[36px] bg-[#121218] px-5 pb-6 pt-6 text-center">
                <p className="text-[11px] font-extrabold tracking-[0.16em]">RATE YOUR CALL EXPERIENCE</p>
                <p className="mt-2 text-[12px] text-white/70">How was your session with {guide.name}?</p>
                <div className="mt-4 flex justify-center gap-2" role="radiogroup" aria-label="Rating">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setStars(n)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[16px] bg-white/8 transition-transform active:scale-90" style={{ background: n <= stars ? "rgba(253,171,17,0.18)" : "rgba(255,255,255,0.07)" }}>
                      <Star className="h-5 w-5" style={n <= stars ? { color: "#FDAB11", fill: "#FDAB11" } : { color: "rgba(255,255,255,0.45)" }} />
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-white/6 px-3 py-3 text-left text-[11px] text-white/40" style={{ background: "rgba(255,255,255,0.06)" }}>
                  Write additional feedback (optional)...
                </div>
                <button type="button" disabled={stars === 0} onClick={() => { setStars(0); setToast("Feedback submitted."); go("discover"); }} className="mt-4 h-11 w-full cursor-pointer rounded-2xl text-[12px] font-extrabold tracking-wide shadow-[3px_3px_0_#000] disabled:opacity-45" style={{ background: CORAL }}>
                  SUBMIT FEEDBACK
                </button>
                <button type="button" onClick={() => { setStars(0); go("discover"); }} className="mt-3 cursor-pointer text-[11px] font-semibold text-white/60">
                  Skip &amp; Continue
                </button>
              </div>
            </div>
          )}

          {/* ---------------- Wallet ---------------- */}
          {screen === "wallet" && (
            <div className="sheet-up no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pb-6">
              <div className="flex items-center gap-2 pb-3 pt-1">
                <RoundBack onClick={() => go("discover")} />
                <div>
                  <p className="text-[15px] font-extrabold leading-tight">Wallet</p>
                  <p className="text-[9px] font-bold tracking-[0.16em] text-white/55">YOUR BALANCE</p>
                </div>
              </div>
              <div className="rounded-[22px] p-4" style={{ background: "linear-gradient(140deg, rgba(255,90,95,0.32), rgba(236,72,153,0.14) 60%, #161822)" }}>
                <p className="text-[11px] text-white/70">Total balance</p>
                <p className="mt-1 text-[30px] font-extrabold tabular-nums tracking-tight">₹{balance.toLocaleString("en-IN")}</p>
                <p className="mt-1 text-[10.5px] text-white/65">Use it for voice &amp; video calls</p>
              </div>
              <p className="mt-5 text-[10px] font-extrabold tracking-[0.16em] text-white/60">CHOOSE AN AMOUNT</p>
              <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Amount to add">
                {AMOUNTS.map((a) => (
                  <button key={a} type="button" role="radio" aria-checked={amount === a} onClick={() => setAmount(a)} className="h-12 cursor-pointer rounded-[14px] border text-[13px] font-bold tabular-nums transition-colors" style={amount === a ? { borderColor: CORAL, background: "rgba(255,90,95,0.14)" } : { borderColor: "rgba(255,255,255,0.12)", background: "#121218" }}>
                    ₹{a.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => { setBalance((b) => b + amount); setToast(`₹${amount.toLocaleString("en-IN")} added in this preview. No payment was taken.`); }} className="mt-4 h-11 w-full cursor-pointer rounded-2xl text-[12px] font-extrabold tracking-wide" style={{ background: `linear-gradient(90deg, ${CORAL}, #EC4899)` }}>
                ADD MONEY
              </button>
              <p className="mt-3 text-center text-[10px] leading-relaxed text-white/50">In the app, top-ups are paid through Google Play.</p>
            </div>
          )}

          {/* Before-you-connect dialog (shown before every call in the app) */}
          {confirm && (
            <div className="fade-in absolute inset-0 z-20 flex items-center justify-center bg-black/70 px-5">
              <div className="sheet-up w-full rounded-[28px] bg-[#161822] p-5 text-center" role="alertdialog" aria-label="Before you connect">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full" style={{ background: "rgba(255,90,95,0.16)", color: CORAL }}>
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[15px] font-extrabold">Before you connect</p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-white/70">
                  Keep conversations in the app. For your safety, please don&apos;t share personal contact details or arrange to meet offline.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setConfirm(null)} className="h-10 cursor-pointer rounded-full bg-white/10 text-[12px] font-bold">Cancel</button>
                  <button type="button" onClick={() => startCall(confirm)} className="h-10 cursor-pointer rounded-full text-[12px] font-bold" style={{ background: CORAL }}>Start</button>
                </div>
              </div>
            </div>
          )}

          {toast && (
            <div className="fade-in pointer-events-none absolute inset-x-5 top-10 z-30 flex items-start gap-2 rounded-2xl bg-white px-3 py-2.5 text-[11px] font-semibold leading-snug text-black shadow-xl" role="status">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
              {toast}
            </div>
          )}
        </div>
      </div>

      {caption && (
        <p className="mt-4 max-w-[300px] text-center text-xs leading-relaxed opacity-70">
          Working preview with sample profiles. Tap around: no real call is placed and no payment is taken.
        </p>
      )}
    </div>
  );
}

function RoundBack({ onClick, label = "Back" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15">
      <ChevronLeft className="h-4 w-4" />
    </button>
  );
}

function ProfileBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-3 rounded-[18px] border border-white/8 bg-[#101018] p-3.5" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
      <p className="mb-2 text-[9px] font-extrabold tracking-[0.18em] text-white/50">{title}</p>
      {children}
    </div>
  );
}

function CallControl({
  label,
  active = false,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} aria-label={label} aria-pressed={active} className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors" style={{ background: active ? "#27AE60" : "rgba(255,255,255,0.12)" }}>
      {children}
    </button>
  );
}

function FilterCard({
  title,
  value,
  onChange,
  options,
  allLabel,
}: {
  title: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
  allLabel: string;
}) {
  return (
    <div className="rounded-[20px] bg-[#121218] p-3.5">
      <p className="mb-2.5 text-[9px] font-extrabold tracking-[0.18em] text-white/55">{title}</p>
      <div className="flex flex-wrap gap-1.5">
        {[{ id: "all", label: allLabel }, ...options].map((o) => {
          const on = value === o.id;
          return (
            <button key={o.id} type="button" aria-pressed={on} onClick={() => onChange(o.id)} className="inline-flex cursor-pointer items-center gap-1 rounded-[22px] px-2.5 py-1.5 text-[10.5px] font-semibold transition-colors" style={on ? { background: CORAL, color: "#fff" } : { background: "#202332", color: "#c9c9d6" }}>
              {on && <Check className="h-3 w-3" />}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
