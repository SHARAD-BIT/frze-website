"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Check,
  FileText,
  Info,
  Landmark,
  Lock,
  Plus,
  ShieldCheck,
  Wallet,
  X,
} from "lucide-react";
import { CORAL, rupees } from "./phone";

export interface TopUp {
  amount: number;
  when: string;
  ref: string;
}

const AMOUNTS = [50, 100, 500, 750, 1000, 1500];
const TABS = ["ALL", "CALL BALANCE", "EARNINGS"] as const;
const GREEN = "#10B981";
const PAID = "#27AE60";

export function WalletScreen({
  balance,
  topUps,
  onBack,
  onAdd,
  onNote,
}: {
  balance: number;
  topUps: TopUp[];
  onBack: () => void;
  onAdd: () => void;
  onNote: (text: string) => void;
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("ALL");
  const rows = tab === "EARNINGS" ? [] : topUps;

  return (
    <div className="sheet-up absolute inset-0 flex flex-col bg-black">
      <div className="flex items-center gap-[14px] px-[16px] pb-[14px] pt-[44px]">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#121218]"
        >
          <ArrowLeft className="h-[20px] w-[20px]" />
        </button>
        <div className="flex-1">
          <p className="text-[18px] font-medium leading-[1.3]">Wallet</p>
          <p className="text-[9px] font-medium tracking-[2px]" style={{ color: CORAL }}>
            YOUR BALANCE
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNote("Guides add a bank account here to receive their earnings.")}
          className="flex h-[38px] cursor-pointer items-center gap-[7px] rounded-[13px] border border-white/10 bg-[#121218] px-[13px] text-[10px] font-medium tracking-[0.6px]"
          style={{ color: CORAL }}
        >
          <Landmark className="h-[14px] w-[14px]" />
          ADD BANK ACCOUNT
        </button>
      </div>

      <div className="relative mx-[16px] shrink-0 overflow-hidden rounded-[22px] border border-[#FF5A5F]/20 bg-gradient-to-br from-[#33191F] to-[#1A1319] p-[16px] pt-[14px]">
        <span aria-hidden="true" className="absolute -right-[30px] -top-[46px] h-[130px] w-[130px] rounded-full bg-[#FF5A5F]/10" />
        <span aria-hidden="true" className="absolute right-[70px] top-[34px] h-[26px] w-[26px] rounded-full bg-[#FF5A5F]/10" />
        <span aria-hidden="true" className="absolute -bottom-[40px] -left-[24px] h-[96px] w-[96px] rounded-full bg-[#FF5A5F]/[0.07]" />
        <div className="relative">
          <p className="flex items-center justify-between text-[12.5px] font-medium text-white/60">
            Total balance
            <Wallet className="h-[18px] w-[18px]" style={{ color: CORAL }} />
          </p>
          <p className="mt-[2px] text-[28px] font-medium tabular-nums tracking-[-0.5px]">{rupees(balance, 2)}</p>
          <div className="mt-[10px] grid grid-cols-2 border-t border-white/10 pt-[12px]">
            <Split label="Call Balance" amount={balance} />
            <Split label="Earnings" amount={0} className="border-l border-white/10 pl-[16px]" />
          </div>
          <div className="mt-[14px] grid grid-cols-2 gap-[12px]">
            <button
              type="button"
              onClick={onAdd}
              className="flex h-[40px] cursor-pointer items-center justify-center gap-[8px] rounded-[12px] bg-gradient-to-r from-[#FF5A5F] to-[#EC4899] text-[14px] font-medium text-black"
            >
              <Plus className="h-[16px] w-[16px]" />
              Add money
            </button>
            <button
              type="button"
              onClick={() => onNote("Guides can move earnings into their call balance here.")}
              className="flex h-[40px] cursor-pointer items-center justify-center gap-[8px] rounded-[12px] border-[1.2px] border-[#FF5A5F]/50 text-[14px] font-medium"
              style={{ color: CORAL }}
            >
              <ArrowLeftRight className="h-[16px] w-[16px]" />
              Transfer
            </button>
          </div>
        </div>
      </div>

      <div className="mx-[16px] mt-[16px] grid shrink-0 grid-cols-3 gap-[8px]">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`h-[34px] cursor-pointer rounded-[11px] border text-[10.5px] font-medium tracking-[1px] transition-colors ${
              tab === t ? "border-transparent" : "border-white/10 bg-[#121218]"
            }`}
            style={tab === t ? { background: CORAL } : undefined}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="mx-[16px] mb-[8px] mt-[12px] text-[10.5px] font-medium tracking-[1.5px] text-white/55">TRANSACTIONS</p>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        {rows.length === 0 && <p className="pt-[40px] text-center text-[13px] text-white/55">No transactions found</p>}
        {rows.map((t) => (
          <div key={t.ref} className="border-b border-white/[0.08] bg-[#121218] px-[16px] py-[14px]">
            <div className="flex items-center gap-[12px]">
              <span
                className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[14px] bg-[#27AE60]/20"
                style={{ color: PAID }}
              >
                <Wallet className="h-[20px] w-[20px]" />
              </span>
              <div className="flex-1">
                <p className="text-[14.5px] font-medium">Wallet Top Up</p>
                <p className="mt-[1px] text-[10px] text-white/45">{t.ref}</p>
              </div>
              <div className="text-right">
                <p className="text-[16px] font-medium leading-[1.3] tabular-nums" style={{ color: PAID }}>
                  +{rupees(t.amount, 2)}
                </p>
                <span
                  className="mt-[2px] inline-block rounded-[6px] bg-[#27AE60]/15 px-[8px] py-[2px] text-[9px] font-medium tracking-[0.5px]"
                  style={{ color: PAID }}
                >
                  SUCCESS
                </span>
                <p className="mt-[4px] text-[10px] text-white/70">{t.when}</p>
              </div>
            </div>
            <div className="mt-[10px] border-t border-white/[0.08] pt-[8px]">
              <span className="ml-auto flex h-[26px] w-fit items-center gap-[5px] rounded-[8px] border border-[#2DD4BF]/35 bg-[#2DD4BF]/10 px-[10px] text-[11px] font-medium text-[#2DD4BF]">
                <FileText className="h-[12px] w-[12px]" />
                Invoice
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const Split = ({ label, amount, className = "" }: { label: string; amount: number; className?: string }) => (
  <div className={className}>
    <p className="text-[11.5px] font-medium text-white/60">{label}</p>
    <p className="mt-[1px] text-[16px] font-medium tabular-nums">{rupees(amount, 2)}</p>
  </div>
);

export function AddMoneyScreen({
  balance,
  onClose,
  onPay,
}: {
  balance: number;
  onClose: () => void;
  onPay: (amount: number) => void;
}) {
  const [amount, setAmount] = useState(500);
  const gst = Math.round(amount * 0.18);

  return (
    <div className="sheet-up absolute inset-0 flex flex-col bg-black">
      <div className="flex items-center gap-[14px] px-[16px] pb-[14px] pt-[44px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[14px] border border-white/10 bg-[#121218]"
        >
          <X className="h-[20px] w-[20px]" />
        </button>
        <div>
          <p className="text-[22px] font-medium leading-[1.25] tracking-[-0.5px]">Add Money</p>
          <p className="mt-[2px] flex items-center gap-[5px] text-[12.5px] font-medium text-white/60">
            <Wallet className="h-[13px] w-[13px]" />
            Balance {rupees(balance, 2)}
          </p>
        </div>
      </div>

      <div className="min-h-0 flex-1 px-[16px] pt-[4px]">
        <p className="text-[12px] font-medium tracking-[0.5px] text-white/60">CHOOSE AN AMOUNT</p>
        <div role="radiogroup" aria-label="Amount to add" className="mt-[16px] grid grid-cols-3 gap-[9px]">
          {AMOUNTS.map((a) => {
            const on = amount === a;
            return (
              <button
                key={a}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setAmount(a)}
                className={`relative h-[55px] cursor-pointer rounded-[16px] text-[17px] font-medium tabular-nums ${
                  on
                    ? "border-[2px] border-[#FF5A5F] bg-gradient-to-br from-[#6B2532] to-[#4A3A20] shadow-[0_6px_0_rgba(90,30,35,0.9)]"
                    : "border border-white/[0.12] bg-[#121218]"
                }`}
              >
                {rupees(a)}
                {a === 500 && (
                  <span className="absolute -top-[9px] left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#EC4899] to-[#84CC16] px-[8px] py-[1px] text-[8.5px] font-semibold tracking-[0.6px] text-black">
                    POPULAR
                  </span>
                )}
                {on && (
                  <span
                    className="absolute right-[6px] top-[5px] flex h-[13px] w-[13px] items-center justify-center rounded-full text-black"
                    style={{ background: CORAL }}
                  >
                    <Check className="h-[9px] w-[9px]" strokeWidth={3.5} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-[20px] flex gap-[7px] text-[11.5px] font-medium leading-[1.4] text-white/60">
          <Info className="mt-[1px] h-[13px] w-[13px] shrink-0" />
          <span>
            GST (18%) is a government tax added on top of the recharge. Your full {rupees(amount)} goes into your wallet.
          </span>
        </p>
      </div>

      <div className="border-t border-white/10 px-[16px] pb-[20px] pt-[12px]">
        <div className="flex items-start justify-center rounded-[16px] border border-[#10B981]/35 bg-[#10211F] px-[10px] py-[10px] text-center">
          <div className="flex-1">
            <p className="text-[11px] font-medium text-white/60">You pay</p>
            <p className="text-[19px] font-medium tabular-nums">{rupees(amount + gst)}</p>
            <p className="text-[10.5px] text-white/60">incl. {rupees(gst)} GST</p>
          </div>
          <ArrowRight className="mt-[20px] h-[18px] w-[18px]" style={{ color: GREEN }} />
          <div className="flex-1">
            <p className="text-[11px] font-medium text-white/60">Wallet gets</p>
            <p className="text-[21px] font-medium tabular-nums" style={{ color: GREEN }}>
              {rupees(amount)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onPay(amount)}
          className="mt-[10px] flex h-[46px] w-full cursor-pointer items-center justify-center gap-[7px] rounded-[16px] text-[14.5px] font-medium text-black shadow-[0_7px_0_rgba(110,45,50,0.9)]"
          style={{ background: "linear-gradient(90deg, #EC4899, #F98BB0 20%, #FF5A5F 42%, #F0714F 66%, #84CC30)" }}
        >
          <Lock className="h-[15px] w-[15px]" />
          Pay {rupees(amount + gst)}
        </button>
        <p className="mt-[16px] flex items-center justify-center gap-[5px] text-[11px] font-medium text-white/60">
          <ShieldCheck className="h-[13px] w-[13px]" style={{ color: GREEN }} />
          100% secure payment
        </p>
      </div>
    </div>
  );
}
