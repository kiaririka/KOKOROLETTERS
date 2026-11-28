import React, { useState } from "react";
import {
  ShoppingBag,
  Truck,
  Mail,
  Map as MapIcon,
  ShieldCheck,
  Sparkles,
  Heart,
  Send,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { CheckoutSelection } from "./CheckoutDrawer.tsx";

interface HowItWorksProps {
  onSelectWaitlist?: () => void;
  onSelectPlans?: () => void;
  onOpenArchive?: () => void;
  onOpenStampBook?: () => void;
}

export function HowItWorksSection({
  onSelectWaitlist,
  onSelectPlans,
  onOpenArchive,
  onOpenStampBook,
}: HowItWorksProps) {
  const steps = [
    {
      icon: <ShoppingBag className="w-5 h-5 text-[#1b2e24]" />,
      title: "1. Choose Your Path",
      desc: "Start with Month 1 (₹899 / $12), book the 12-Moon Year Bundle (2 months free), or join the free waitlist.",
      cta: "Choose plan →",
      onClick: onSelectPlans,
    },
    {
      icon: <Truck className="w-5 h-5 text-[#1b2e24]" />,
      title: "2. Mailed 1st Week Monthly",
      desc: "Each parcel ships via tracked India Speed Post or affordable worldwide airmail (optional ITPS tracking).",
      cta: "View Letter Archive →",
      onClick: onOpenArchive,
    },
    {
      icon: <Mail className="w-5 h-5 text-[#1b2e24]" />,
      title: "3. Build Your Japan Map",
      desc: "Place each month’s boundary-cut region sticker onto your Month 1 Territory Map to complete all 12 realms.",
      cta: "Open Stamp Book →",
      onClick: onOpenStampBook,
    },
  ];

  return (
    <section id="how-it-works" className="rounded-3xl bg-[#d7e5de] border border-[#9cbfae]/50 px-6 py-10 md:px-12 md:py-14 space-y-8 text-center">
      <div className="space-y-2 max-w-xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#1b2e24]">
          How It Works
        </h3>
        <p className="text-xs sm:text-sm text-[#355244]">
          A slow, tactile 12-month journey from Hokkaido to Okinawa—no screens required.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {/* Horizontal connecting hairline on desktop */}
        <div className="hidden md:block absolute top-6 left-[16%] right-[16%] h-px bg-[#1b2e24]/25 pointer-events-none" />

        {steps.map((step, idx) => (
          <button
            type="button"
            key={idx}
            onClick={step.onClick}
            className="relative flex flex-col items-center space-y-2.5 z-10 p-3 rounded-2xl hover:bg-[#faf6eb]/55 transition-colors cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full bg-[#faf6eb] border border-[#1b2e24]/20 shadow-xs flex items-center justify-center group-hover:scale-105 transition-transform">
              {step.icon}
            </div>
            <h4 className="font-serif font-bold text-base text-[#1b2e24]">
              {step.title}
            </h4>
            <p className="text-xs text-[#355244] leading-relaxed max-w-xs">
              {step.desc}
            </p>
            {step.onClick && (
              <span className="text-[11px] font-mono font-bold text-[#1b2e24] group-hover:underline pt-0.5">
                {step.cta}
              </span>
            )}
          </button>
        ))}
      </div>

      {onSelectWaitlist && (
        <div>
          <button
            type="button"
            onClick={onSelectWaitlist}
            className="text-xs font-serif font-bold underline text-[#1b2e24] hover:text-[#46667c] cursor-pointer"
          >
            Not ready to commit? Join the free Batch 01 Waitlist →
          </button>
        </div>
      )}
    </section>
  );
}

interface CraftPromiseStripProps {
  onOpenMap?: () => void;
  onOpenStampBook?: () => void;
  onOpenPlans?: () => void;
  onOpenWhispers?: () => void;
}

export function CraftPromiseStrip({
  onOpenMap,
  onOpenStampBook,
  onOpenPlans,
  onOpenWhispers,
}: CraftPromiseStripProps) {
  const pillars = [
    {
      icon: <MapIcon className="w-5 h-5 text-[#46667c]" />,
      title: "Month 1 Territory Map",
      subtitle: "Included free only for inaugural Month 1 joiners",
      onClick: onOpenMap,
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#46667c]" />,
      title: "Boundary-Cut Stickers",
      subtitle: "Shaped to each region to build a new map over 12 moons",
      onClick: onOpenStampBook,
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#46667c]" />,
      title: "Flexible Options",
      subtitle: "Try Month 1, prepay the Year Bundle, or join free waitlist",
      onClick: onOpenPlans,
    },
    {
      icon: <Heart className="w-5 h-5 text-[#46667c]" />,
      title: "Screen-Free Ritual",
      subtitle: "Art prints, stickers & lore inspired by real Japanese places",
      onClick: onOpenWhispers,
    },
  ];

  return (
    <section className="rounded-3xl bg-[#547365] p-5 md:p-8 shadow-xs">
      <div className="bg-[#faf6eb] rounded-2xl p-5 md:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
        {pillars.map((item, idx) => (
          <button
            type="button"
            key={idx}
            onClick={item.onClick}
            className="flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-white transition-colors cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-white border border-[#eedba5] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
              {item.icon}
            </div>
            <h4 className="font-serif font-bold text-sm text-[#1b2e24] group-hover:underline">
              {item.title}
            </h4>
            <p className="text-[11px] text-[#547365] leading-relaxed max-w-[210px]">
              {item.subtitle}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}

interface NewsletterBandProps {
  onSubscribeEmail: (email: string) => Promise<"success" | "already-signed-up" | "error">;
}

export function MeadowNewsletterBand({ onSubscribeEmail }: NewsletterBandProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "already" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("submitting");
    const res = await onSubscribeEmail(email.trim());
    if (res === "already-signed-up") {
      setStatus("already");
    } else if (res === "error") {
      setStatus("error");
    } else {
      setStatus("success");
      setEmail("");
    }
  };

  return (
    <section className="rounded-3xl bg-[#efe0c3] border border-[#dcd0ac] px-6 py-10 md:py-12 text-center space-y-4">
      <div className="space-y-1.5 max-w-lg mx-auto">
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#1b2e24]">
          Join the Meadow Whispers
        </h3>
        <p className="text-xs sm:text-sm text-[#547365]">
          Hear about Batch 01 launch updates, paper samples, and upcoming Japanese regions.
        </p>
      </div>

      {status === "success" || status === "already" ? (
        <div className="inline-flex items-center gap-2 bg-white/90 border border-emerald-200 text-emerald-900 px-4 py-2.5 rounded-xl text-xs font-serif font-bold">
          <Check className="w-4 h-4 text-emerald-700" />
          <span>
            {status === "already"
              ? "You are already signed up for Meadow Whispers! 🍃"
              : "Your scroll is sealed! Watch your inbox for Batch 01 updates. 🍃"}
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="relative flex items-center bg-white rounded-xl border border-[#1b2e24]/25 shadow-2xs overflow-hidden">
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 text-xs bg-transparent text-[#1b2e24] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              aria-label="Subscribe to newsletter"
              className="px-4 py-3 text-[#1b2e24] hover:text-[#46667c] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          {status === "error" && (
            <p className="text-[11px] text-rose-700 mt-1.5">
              Could not subscribe right now — please check your email and try again.
            </p>
          )}
        </form>
      )}
    </section>
  );
}

interface StickyBottomCtaBarProps {
  visible: boolean;
  selection: CheckoutSelection;
  priceLabel: string;
  strikeLabel?: string | null;
  quantity: number;
  onChangeQuantity: (qty: number) => void;
  onPrimaryAction: () => void;
}

export function StickyBottomCtaBar({
  visible,
  selection,
  priceLabel,
  strikeLabel,
  quantity,
  onChangeQuantity,
  onPrimaryAction,
}: StickyBottomCtaBarProps) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1b2e24]/15 shadow-lg px-4 py-2.5">
      <div className="max-w-5xl mx-auto flex items-center gap-3">
        <div className="hidden sm:block text-left pr-2">
          <div className="text-xs font-serif font-bold text-[#1b2e24]">
            {selection === "year-bundle"
              ? "12-Moon Whole Year Bundle"
              : selection === "waitlist"
              ? "Founding Batch 01 Waitlist"
              : "First Month Passage"}
          </div>
          <div className="text-[10px] font-mono text-[#547365]">
            {selection === "waitlist" ? "No charge today" : "Month 1 incl. free Territory Map"}
          </div>
        </div>

        {selection !== "waitlist" && (
          <div className="flex items-center bg-[#faf6eb] border border-[#1b2e24]/20 rounded-xl px-1">
            <button
              type="button"
              onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
              aria-label="Decrease quantity"
              className="p-2 text-[#1b2e24] hover:bg-white rounded-lg cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-6 text-center font-mono text-xs font-bold text-[#1b2e24]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onChangeQuantity(Math.min(5, quantity + 1))}
              aria-label="Increase quantity"
              className="p-2 text-[#1b2e24] hover:bg-white rounded-lg cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onPrimaryAction}
          className="flex-1 py-2.5 px-4 bg-[#46667c] hover:bg-[#385366] text-[#faf6eb] rounded-xl text-xs sm:text-sm font-serif font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>
            {selection === "waitlist"
              ? "Join Free Waitlist"
              : `Claim My Spot  |  ${priceLabel}`}
          </span>
          {strikeLabel && (
            <span className="text-xs line-through opacity-75 font-normal">
              {strikeLabel}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
