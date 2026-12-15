"use client";

import React from "react";
import {
  ArrowUpRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  Languages,
  Moon,
  Phone,
  Settings,
  Smartphone,
  Sun,
  Video,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { CallMode } from "./CallScreens";
import { CORAL, clock } from "./phone";

export interface PastCall {
  id: number;
  name: string;
  photo: React.ReactNode;
  mode: CallMode;
  seconds: number;
  when: string;
}

function TabHeader({ title, onBack, onMenu }: { title: string; onBack: () => void; onMenu?: () => void }) {
  const tile =
    "flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[14px] border border-white/10 bg-[#121218]";
  return (
    <div className="flex items-center px-[16px] pb-[14px] pt-[42px]">
      <button type="button" onClick={onBack} aria-label="Back" className={tile}>
        <ChevronLeft className="h-[20px] w-[20px]" />
      </button>
      <p className="flex-1 text-center text-[21px] font-medium">{title}</p>
      {onMenu ? (
        <button type="button" onClick={onMenu} aria-label="More options" className={tile}>
          <EllipsisVertical className="h-[20px] w-[20px]" />
        </button>
      ) : (
        <span className="w-[44px]" />
      )}
    </div>
  );
}

export function HistoryTab({
  calls,
  onBack,
  onOpen,
}: {
  calls: PastCall[];
  onBack: () => void;
  onOpen: (name: string) => void;
}) {
  return (
    <div className="absolute inset-0 flex flex-col bg-black">
      <TabHeader title="Call History" onBack={onBack} />
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-[84px]">
        {calls.map((c) => {
          const Icon = c.mode === "video" ? Video : Phone;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onOpen(c.name)}
              aria-label={`${c.name}, ${c.mode} call, ${clock(c.seconds)}. Open profile`}
              className="flex w-full cursor-pointer items-center gap-[10px] border-b border-white/[0.08] bg-[#121218] px-[16px] py-[13px] text-left"
            >
              <span className="relative h-[62px] w-[62px] shrink-0">
                <span className="block h-full w-full overflow-hidden rounded-full">{c.photo}</span>
                <span className="absolute bottom-0 right-0 flex h-[20px] w-[20px] items-center justify-center rounded-full border-[1.5px] border-[#121218] bg-[#BEF264] text-black">
                  <ArrowUpRight className="h-[10px] w-[10px]" strokeWidth={3} />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-[5px]">
                  <span className="min-w-0 flex-1 truncate text-[15px] font-medium leading-[20px]">{c.name}</span>
                  <Icon className="h-[15px] w-[15px] text-white/55" />
                  <span className="text-[13px] font-medium tabular-nums">{clock(c.seconds)}</span>
                </span>
                <span className="mt-[3px] flex justify-between text-[10px] text-white/55">
                  <span className="uppercase tracking-[0.8px]">{c.mode} call</span>
                  <span>{c.when}</span>
                </span>
              </span>
              <EllipsisVertical aria-hidden="true" className="ml-[5px] h-[18px] w-[18px] shrink-0 text-white/55" />
            </button>
          );
        })}
        <p className="pt-[22px] text-center text-[10px] font-medium tracking-[1.5px] text-white/50">NO MORE CALLS</p>
      </div>
    </div>
  );
}

export function MeTab({
  onBack,
  onWallet,
  onNote,
}: {
  onBack: () => void;
  onWallet: () => void;
  onNote: (text: string) => void;
}) {
  const inApp = () => onNote("This part opens in the app. Try the wallet, the filters or a call here.");
  const panel = "rounded-[22px] border border-white/10 bg-[#121218]";
  return (
    <div className="absolute inset-0 flex flex-col bg-black">
      <TabHeader title="Profile" onBack={onBack} onMenu={inApp} />
      <div className="no-scrollbar min-h-0 flex-1 space-y-[16px] overflow-y-auto px-[10px] pb-[90px]">
        <div className="flex h-[236px] flex-col items-center justify-center rounded-[34px] border border-white/10 bg-[#121218]">
          <span className="flex h-[116px] w-[116px] items-center justify-center rounded-full border-[2px] border-[#FF4D6D] bg-[#171821] text-[46px] font-medium">
            Y
          </span>
          <p className="mt-[14px] text-[23px] font-medium leading-[1.3]">Your name</p>
          <p className="mt-[5px] text-[12.5px] text-white/60">General User</p>
        </div>

        <div className={panel}>
          <Row Icon={Wallet} title="MY WALLET" detail="VIEW BALANCE & TRANSACTIONS" onClick={onWallet} />
        </div>

        <div>
          <p className="mb-[10px] px-[6px] text-[11px] font-medium tracking-[1.5px] text-white/60">IDENTITY</p>
          <div className={panel}>
            <Row Icon={Settings} title="Personal Info" onClick={inApp} />
            <div className="ml-[57px] h-px bg-white/10" />
            <Row Icon={Briefcase} title="Become a Host" onClick={inApp} />
          </div>
        </div>

        <div className={`${panel} p-[13px]`}>
          <div className="flex items-center gap-[12px]">
            <IconTile Icon={Moon} />
            <span>
              <span className="block text-[15px] font-medium">Theme</span>
              <span className="block text-[12px] text-white/60">Device follows your phone&apos;s light or dark setting.</span>
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-[12px] grid grid-cols-3 rounded-[14px] border border-white/10 bg-black p-[3px] text-[12px] font-medium"
          >
            <span className="flex h-[38px] items-center justify-center gap-[7px]">
              <Smartphone className="h-[14px] w-[14px]" />
              Device
            </span>
            <span className="flex h-[38px] items-center justify-center gap-[7px]">
              <Sun className="h-[14px] w-[14px]" />
              Light
            </span>
            <span className="flex h-[38px] items-center justify-center gap-[7px] rounded-[12px] bg-white text-black">
              <Moon className="h-[14px] w-[14px]" />
              Dark
            </span>
          </div>
        </div>

        <div className={panel}>
          <Row
            Icon={Languages}
            title="Language"
            detail="The app is shown in this language."
            value="English"
            onClick={inApp}
          />
        </div>
      </div>
    </div>
  );
}

const IconTile = ({ Icon }: { Icon: LucideIcon }) => (
  <span
    className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[10px] bg-[#FF5A5F]/20"
    style={{ color: CORAL }}
  >
    <Icon className="h-[17px] w-[17px]" />
  </span>
);

function Row({
  Icon,
  title,
  detail,
  value,
  onClick,
}: {
  Icon: LucideIcon;
  title: string;
  detail?: string;
  value?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[60px] w-full cursor-pointer items-center gap-[12px] px-[13px] py-[11px] text-left"
    >
      <IconTile Icon={Icon} />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium leading-[1.35]">{title}</span>
        {detail && <span className="block truncate text-[12px] text-white/60">{detail}</span>}
      </span>
      {value && (
        <span className="text-[13px] font-medium" style={{ color: CORAL }}>
          {value}
        </span>
      )}
      <ChevronRight className="h-[18px] w-[18px] text-white/60" />
    </button>
  );
}
