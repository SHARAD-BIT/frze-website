"use client";

import React, { useEffect, useMemo, useState } from "react";
import { EXAMPLE_RATES, SAMPLE_GUIDES, topicById, type SampleGuide } from "@/lib/frze-data";
import { CallScreen, RatingSheet, SafetyPrompt, type CallMode, type CallPhase } from "./CallScreens";
import { FilterLoader, FilterScreen, NO_FILTERS, anyFilter, type Filters } from "./FilterScreen";
import { ProfileMenu, ProfileScreen } from "./ProfileScreen";
import { NavCapsule, PulseHome, type Tab } from "./PulseHome";
import { HistoryTab, MeTab, type PastCall } from "./TabScreens";
import { AddMoneyScreen, WalletScreen, type TopUp } from "./WalletScreens";
import { GuidePhoto, PhoneFrame, Toast, rupees, stamp } from "./phone";

/**
 * A working, tappable copy of the Frze Android app: the same home card deck,
 * profile, safety prompt, call screen, rating sheet and wallet, with the app's
 * own wording, colours and sizes. Profiles are samples and nothing real
 * happens: no call is placed and no payment is taken.
 */

export type DemoScreen = Tab | "filter" | "profile" | "call" | "rate" | "wallet" | "topup";

const avatarOf = (g: SampleGuide) => <GuidePhoto src={g.photo} head className="h-full w-full" />;

const PAST_CALLS: PastCall[] = [
  {
    id: 1,
    name: SAMPLE_GUIDES[1].name,
    photo: avatarOf(SAMPLE_GUIDES[1]),
    mode: "voice",
    seconds: 504,
    when: "Dec 12, 2026 at 8:10 PM",
  },
  {
    id: 2,
    name: SAMPLE_GUIDES[2].name,
    photo: avatarOf(SAMPLE_GUIDES[2]),
    mode: "video",
    seconds: 731,
    when: "Dec 09, 2026 at 6:45 PM",
  },
];
const FIRST_TOP_UP: TopUp = { amount: 500, when: "Dec 09, 2026 at 6:30 PM", ref: "SAMPLE_1" };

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
  const [screen, setScreen] = useState<DemoScreen>(startAt);
  const [deck, setDeck] = useState(0);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [searching, setSearching] = useState(false);
  const [guide, setGuide] = useState<SampleGuide>(SAMPLE_GUIDES[0]);
  const [mode, setMode] = useState<CallMode>("voice");
  const [prompt, setPrompt] = useState<CallMode | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [phase, setPhase] = useState<CallPhase>(startAt === "call" ? "live" : "ringing");
  const [seconds, setSeconds] = useState(startAt === "call" ? 47 : 0);
  const [endNote, setEndNote] = useState<string | null>(null);
  const [calls, setCalls] = useState<PastCall[]>(PAST_CALLS);
  const [balance, setBalance] = useState(FIRST_TOP_UP.amount);
  const [topUps, setTopUps] = useState<TopUp[]>([FIRST_TOP_UP]);
  const [toast, setToast] = useState<string | null>(null);

  const go = (next: DemoScreen) => {
    setMenuOpen(false);
    setScreen(next);
    onScreen?.(next);
  };

  const guides = useMemo(
    () =>
      SAMPLE_GUIDES.filter(
        (g) =>
          (!filters.topic || g.topics.includes(filters.topic)) &&
          (!filters.languages.length || filters.languages.some((l) => g.languages.includes(l)))
      ),
    [filters]
  );

  // Call lifecycle: ringing, live with a running timer, ended, then the rating sheet.
  useEffect(() => {
    if (screen !== "call") return;
    if (phase === "ringing") {
      const t = setTimeout(() => setPhase("live"), 2400);
      return () => clearTimeout(t);
    }
    if (phase === "live") {
      const t = setInterval(() => setSeconds((s) => s + 1), 1000);
      return () => clearInterval(t);
    }
    const t = setTimeout(() => {
      if (endNote) {
        setToast(endNote);
        setEndNote(null);
        go("discover");
      } else {
        go("rate");
      }
    }, 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, phase]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!searching) return;
    const t = setTimeout(() => setSearching(false), 1300);
    return () => clearTimeout(t);
  }, [searching]);

  const ask = (g: SampleGuide, m: CallMode) => {
    setGuide(g);
    setPrompt(m);
  };

  const startCall = (m: CallMode) => {
    setMode(m);
    setPrompt(null);
    setSeconds(0);
    setPhase("ringing");
    go("call");
  };

  const endCall = (note?: string) => {
    if (phase === "live") {
      setCalls((c) => [
        { id: c.length + 1, name: guide.name, photo: avatarOf(guide), mode, seconds, when: stamp(new Date()) },
        ...c,
      ]);
    }
    setEndNote(note ?? null);
    setPhase("ended");
  };

  const pay = (amount: number) => {
    setBalance((b) => b + amount);
    setTopUps((t) => [{ amount, when: stamp(new Date()), ref: `SAMPLE_${t.length + 1}` }, ...t]);
    setToast(`${rupees(amount)} added in this preview. No payment was taken. In the app, you pay through Google Play.`);
    go("wallet");
  };

  const block = () => {
    setToast(`${guide.name} is blocked. This is a preview, so nothing was sent.`);
    go("discover");
  };

  const tab: Tab | null = screen === "discover" || screen === "history" || screen === "me" ? screen : null;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <PhoneFrame label="Interactive preview of the Frze app">
        {screen === "discover" &&
          (searching ? (
            <FilterLoader />
          ) : (
            <PulseHome
              guides={guides}
              index={deck}
              onIndex={setDeck}
              filtersActive={anyFilter(filters)}
              onFilter={() => go("filter")}
              onWallet={() => go("wallet")}
              onOpen={(g) => {
                setGuide(g);
                go("profile");
              }}
              onVoice={(g) => ask(g, "voice")}
              onVoiceNote={(g) => setToast(`No voice intro available for ${g.name}`)}
            />
          ))}

        {screen === "history" && (
          <HistoryTab
            calls={calls}
            onBack={() => go("discover")}
            onOpen={(name) => {
              setGuide(SAMPLE_GUIDES.find((g) => g.name === name) ?? guide);
              go("profile");
            }}
          />
        )}

        {screen === "me" && <MeTab onBack={() => go("discover")} onWallet={() => go("wallet")} onNote={setToast} />}

        {tab && <NavCapsule tab={tab} onTab={go} />}

        {screen === "filter" && (
          <FilterScreen
            value={filters}
            onBack={() => go("discover")}
            onApply={(f) => {
              setFilters(f);
              setDeck(0);
              setSearching(true);
              go("discover");
            }}
          />
        )}

        {screen === "profile" && (
          <div className="sheet-up absolute inset-0">
            <ProfileScreen
              profile={{
                ...guide,
                topics: guide.topics.map((t) => topicById(t)?.label ?? t),
                voice: `${rupees(EXAMPLE_RATES.voice)}/min`,
                video: `${rupees(EXAMPLE_RATES.video)}/min`,
              }}
              photo={<GuidePhoto src={guide.photo} className="h-[708px] w-full" />}
              connecting={prompt}
              onBack={() => go("discover")}
              onShare={() => setToast("In the app, this opens your phone's share menu.")}
              onMenu={() => setMenuOpen(true)}
              onVoice={() => ask(guide, "voice")}
              onVideo={() => ask(guide, "video")}
            />
            {menuOpen && (
              <ProfileMenu
                onClose={() => setMenuOpen(false)}
                onReport={() => {
                  setMenuOpen(false);
                  setToast("Report submitted. This is a preview, so nothing was sent.");
                }}
                onBlock={block}
              />
            )}
          </div>
        )}

        {screen === "call" && (
          <CallScreen
            name={guide.name}
            mode={mode}
            phase={phase}
            seconds={seconds}
            photo={<GuidePhoto src={guide.photo} className="h-full w-full" />}
            avatar={avatarOf(guide)}
            onEnd={() => endCall()}
            onReport={() => endCall("The call has ended and our team will review this report.")}
            onBlock={() => endCall("The call has ended and this person is blocked.")}
          />
        )}

        {screen === "rate" && (
          <RatingSheet
            name={guide.name}
            onSubmit={() => {
              setToast("Feedback submitted.");
              go("discover");
            }}
            onSkip={() => go("discover")}
            onBlock={block}
          />
        )}

        {screen === "wallet" && (
          <WalletScreen
            balance={balance}
            topUps={topUps}
            onBack={() => go("discover")}
            onAdd={() => go("topup")}
            onNote={setToast}
          />
        )}
        {screen === "topup" && <AddMoneyScreen balance={balance} onClose={() => go("wallet")} onPay={pay} />}

        {prompt && <SafetyPrompt mode={prompt} onCancel={() => setPrompt(null)} onStart={() => startCall(prompt)} />}
        {toast && <Toast>{toast}</Toast>}
      </PhoneFrame>

      {caption && (
        <p className="mt-4 max-w-[310px] text-center text-xs leading-relaxed opacity-70">
          Working preview of the app with sample profiles. Swipe the card or tap a button. No real call is placed and no
          payment is taken.
        </p>
      )}
    </div>
  );
}
