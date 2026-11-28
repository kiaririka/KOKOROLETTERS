import React, { useState } from "react";
import {
  Truck,
  Mail,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Minus,
  Plus,
  CreditCard,
  Map as MapIcon,
  Image as ImageIcon,
  BookOpen,
  Star,
  Tag,
  Compass,
} from "lucide-react";
import {
  SupportedCurrency,
  INTERNATIONAL_CURRENCIES,
  getPlanPriceString,
  getTrackedUpgradePriceString,
} from "../currencyService.ts";
import { CheckoutSelection } from "./CheckoutDrawer.tsx";
import japanMapImg from "../assets/japan_parchment_map.jpg";
import { REGIONS_METADATA } from "../data/lore.ts";
import { RegionConfig } from "../types.ts";

interface MailClubProductHeroProps {
  regionConfigs?: RegionConfig[];
  destination: "India" | "International";
  onToggleDestination: (dest: "India" | "International") => void;
  selectedCurrency: SupportedCurrency;
  selection: CheckoutSelection;
  onChangeSelection: (sel: CheckoutSelection) => void;
  intlTracked: boolean;
  onToggleIntlTracked: (tracked: boolean) => void;
  quantity: number;
  onChangeQuantity: (qty: number) => void;
  onPrimaryAction: () => void;
  onExploreJournal: () => void;
  onOpenArchive?: () => void;
  onOpenStampBook?: () => void;
  onOpenSampleLetter?: () => void;
  onSelectRegionOnMap?: (regionId: string) => void;
  onOpenPayment?: (dest: "India" | "International") => void;
  ctaAnchorRef?: React.RefObject<HTMLDivElement | null>;
}

const BUYBOX_FAQS = [
  {
    q: "What comes inside a Kokoro Letters envelope?",
    a: "Each monthly envelope contains a textured scenic art print, a custom spirit sticker, a precision boundary-cut regional map sticker, and a wax-sealed creator lore letter exploring that region of Japan. Subscribers who join in Month 1 also receive the envelope-sized Territory Map of Japan for free.",
  },
  {
    q: "How do the boundary-cut region stickers work?",
    a: "Every month's regional sticker is cut to match the shape of that month's prefecture/region. As you place each sticker over its dashed outline on your Month 1 Japan Map, you gradually build a vibrant new map of Japan across all 12 months.",
  },
  {
    q: "Can I try just one month, or join the waitlist first?",
    a: "Yes! You can purchase just your First Month (₹899 / $12), prepay the 12-Moon Year Bundle (2 months free), or join the free waitlist with zero payment today.",
  },
  {
    q: "Where do you ship and is tracking included?",
    a: "We ship across India and worldwide. Domestic India deliveries include tracked Speed Post at no extra cost. International orders default to affordable Standard Airmail ($12/mo), with an optional Tracked Airmail (ITPS) upgrade available at checkout.",
  },
  {
    q: "Can I pause, cancel, or gift a Year Bundle?",
    a: "Yes—monthly passages can be paused or cancelled anytime from your Travel Ledger, and the 12-Moon Year Bundle works great as a standalone 12-month gift.",
  },
];

const REGION_BOUNDARY_PATHS = [
  { id: "hokkaido", m1: true, d: "M 68,30.5 C 69.5,26 72,21 73.5,15.5 C 75,15 76,18 77,22 C 80,21 83,23 85,27 C 83.5,29 82,32 79.5,35.5 C 76.5,34.5 74,31 71,31 C 69,32 68,30.5 68,30.5 Z" },
  { id: "tohoku", d: "M 66,34.5 C 69,37 70.5,47 67.5,52 C 63.5,50 63.5,41 66,34.5 Z" },
  { id: "shinshu", d: "M 55.5,46 C 59,49 58,56.5 53,56 C 51,51 52.5,47 55.5,46 Z" },
  { id: "kanto", d: "M 59,55 C 65,55 67,62.5 64.5,67.5 C 59.5,67.5 58.5,61 59,55 Z" },
  { id: "chubu", d: "M 51,57 C 55.5,59 55.5,68 51,69.5 C 47.5,67 47.5,60 51,57 Z" },
  { id: "iseshima", d: "M 45,65 C 48.5,67 49,74.5 46,76.5 C 42.5,74 43,67 45,65 Z" },
  { id: "kansai", d: "M 39,50.5 C 44.5,51.5 44.5,61 41,62.5 C 37.5,60 37.5,53 39,50.5 Z" },
  { id: "chugoku", d: "M 28.5,47.5 C 36.5,48.5 37.5,55.5 28.5,56.5 C 24.5,55.5 24.5,49.5 28.5,47.5 Z" },
  { id: "seto", d: "M 32,58 C 39.5,58 40.5,63.5 34,64.5 C 31,63 31,60 32,58 Z" },
  { id: "shikoku", d: "M 26,65 C 32.5,64 33.5,72.5 27,74.5 C 23.5,72 23.5,67 26,65 Z" },
  { id: "kyushu", d: "M 15.5,49.5 C 21.5,50.5 22.5,63.5 17,65.5 C 13.5,62 13.5,52.5 15.5,49.5 Z" },
  { id: "okinawa", d: "M 9.5,74 L 18.5,74 L 18.5,89 L 9.5,89 Z" },
];

export default function MailClubProductHero({
  regionConfigs,
  destination,
  onToggleDestination,
  selectedCurrency,
  selection,
  onChangeSelection,
  intlTracked,
  onToggleIntlTracked,
  quantity,
  onChangeQuantity,
  onPrimaryAction,
  onExploreJournal,
  onOpenArchive,
  onOpenStampBook,
  onOpenSampleLetter,
  onSelectRegionOnMap,
  onOpenPayment,
  ctaAnchorRef,
}: MailClubProductHeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const intlCurrency = selectedCurrency === "INR" ? "USD" : selectedCurrency;
  const currInfo = INTERNATIONAL_CURRENCIES[intlCurrency] || INTERNATIONAL_CURRENCIES.USD;
  const trackedFeeNum = Math.round(6 * ((currInfo.standardMonthly || 12) / 12));

  const getActivePriceDisplay = () => {
    if (selection === "waitlist") {
      return { main: "Free Today", strike: null as string | null, unit: "No charge until Batch 01 opens" };
    }

    if (destination === "India") {
      if (selection === "year-bundle") {
        const total = 8990 * quantity;
        const fullYear = 899 * 12 * quantity;
        return {
          main: `₹${total.toLocaleString("en-IN")}`,
          strike: `₹${fullYear.toLocaleString("en-IN")}`,
          unit: "12 dispatches • Tracked Speed Post included",
        };
      }
      const total = 899 * quantity;
      return {
        main: `₹${total.toLocaleString("en-IN")}`,
        strike: null,
        unit: "Month 1 dispatch • Tracked Speed Post included",
      };
    }

    // International
    if (selection === "year-bundle") {
      const base = currInfo.bundleYearly + (intlTracked ? trackedFeeNum * 12 : 0);
      const fullYear = (currInfo.standardMonthly + (intlTracked ? trackedFeeNum : 0)) * 12;
      return {
        main: `${currInfo.symbol}${(base * quantity).toLocaleString()}`,
        strike: `${currInfo.symbol}${(fullYear * quantity).toLocaleString()}`,
        unit: intlTracked ? "12 dispatches • Tracked Airmail" : "12 dispatches • Standard Airmail",
      };
    }

    const base = currInfo.standardMonthly + (intlTracked ? trackedFeeNum : 0);
    return {
      main: `${currInfo.symbol}${(base * quantity).toLocaleString()}`,
      strike: null,
      unit: intlTracked ? "Month 1 • Tracked Airmail (ITPS)" : "Month 1 • Standard Airmail",
    };
  };

  const priceDisplay = getActivePriceDisplay();
  const standardLabel = getPlanPriceString(destination, "Standard", selectedCurrency);
  const bundleLabel = getPlanPriceString(destination, "Bundle", selectedCurrency);
  const trackedUpgradeStr = getTrackedUpgradePriceString(selectedCurrency);

  const monthStrike =
    destination === "India"
      ? `₹${(899 * 12).toLocaleString("en-IN")}`
      : `${currInfo.symbol}${(currInfo.standardMonthly * 12).toLocaleString()}`;

  return (
    <section className="space-y-6">
      {/* Top Scarcity & Founding Batch Banner (Myth Bridger style, adapted to Ghibli Forest Slate) */}
      <div className="bg-[#547365] text-[#faf6eb] rounded-2xl px-6 py-3.5 text-center shadow-xs">
        <p className="text-xs sm:text-sm font-serif font-bold tracking-wide">
          Founding Batch 01 • Month 1 includes the collectible Japan Territory Map free!
        </p>
        <p className="text-[11px] text-[#e3ece8] mt-0.5">
          Start with your First Month, book the 12-Moon Year Bundle, or join the free waitlist.
        </p>
      </div>

      {/* 2-Column Product Showcase & Buy Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT COLUMN: Sticky Gallery Viewer + 4 Thumbnails */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
          <div className="relative aspect-[5/4] w-full rounded-2xl overflow-hidden border border-[#1b2e24]/15 bg-[#f4efe1] shadow-sm">
            {/* SLIDE 0: Month 1 Territory Map Concept */}
            {activeSlide === 0 && (
              <div className="relative w-full h-full">
                <img
                  src={japanMapImg}
                  alt="Kokoro Letters 12-Region Territory Map"
                  className="w-full h-full object-cover filter saturate-[0.75] brightness-[1.03]"
                />
                <div className="absolute inset-0 bg-[#86ab9a]/15 mix-blend-color pointer-events-none" />
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                  {REGION_BOUNDARY_PATHS.map((reg) => (
                    <path
                      key={reg.id}
                      d={reg.d}
                      fill={reg.m1 ? "rgba(143,45,45,0.16)" : "rgba(250,246,235,0.18)"}
                      stroke={reg.m1 ? "#8f2d2d" : "#2e4b3c"}
                      strokeWidth={reg.m1 ? "0.7" : "0.45"}
                      strokeDasharray="1.1,0.8"
                    />
                  ))}
                </svg>
                <button
                  type="button"
                  onClick={onExploreJournal}
                  className="absolute top-3 left-3 bg-[#faf6eb]/95 hover:bg-white backdrop-blur-xs border border-[#dcd3b9] px-3 py-1 rounded-full text-[10px] font-mono font-bold text-[#1b2e24] transition-colors cursor-pointer"
                >
                  Month 1 Exclusive • Interactive Map →
                </button>
                <button
                  type="button"
                  onClick={onExploreJournal}
                  className="absolute bottom-8 left-3 right-3 bg-[#1b2e24]/85 hover:bg-[#1b2e24] backdrop-blur-xs text-[#faf6eb] px-3.5 py-2 rounded-xl text-[11px] flex items-center justify-between transition-colors cursor-pointer text-left"
                >
                  <span className="font-serif">Precision region stickers build a new map over 12 months</span>
                  <span className="font-mono text-[10px] text-[#f5dfb8] shrink-0 ml-2 underline">Explore →</span>
                </button>
              </div>
            )}

            {/* SLIDE 1: "Every Month Includes" Flat-Lay Infographic (Myth Bridger Slide 2 style) */}
            {activeSlide === 1 && (
              <div className="w-full h-full bg-[#b6cdc2] p-5 flex flex-col justify-between relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-base sm:text-lg text-[#1b2e24] tracking-tight">
                    Every month includes:
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-white/80 text-[#1b2e24] px-2.5 py-0.5 rounded-full border border-[#1b2e24]/15">
                    5 Physical Keepsakes
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 my-auto py-2">
                  <button
                    type="button"
                    onClick={onOpenArchive}
                    className="bg-[#faf6eb] hover:bg-white border border-[#dcd3b9] hover:border-[#1b2e24]/40 rounded-xl p-3 shadow-xs rotate-[-1.5deg] hover:rotate-0 transition-all space-y-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-[#547365]">
                      <span className="flex items-center gap-1.5"><ImageIcon className="w-3.5 h-3.5 text-amber-800" /> Art Print</span>
                      <span>→</span>
                    </div>
                    <p className="font-serif font-bold text-xs text-[#1b2e24]">Scenic Ghibli Landscape</p>
                    <p className="text-[10px] text-[#547365] leading-snug">Textured fine-art print of the month’s real Japanese setting.</p>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenSampleLetter}
                    className="bg-[#faf6eb] hover:bg-white border border-[#dcd3b9] hover:border-[#1b2e24]/40 rounded-xl p-3 shadow-xs rotate-[1.5deg] hover:rotate-0 transition-all space-y-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-[#547365]">
                      <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-emerald-800" /> Lore Letter</span>
                      <span>→</span>
                    </div>
                    <p className="font-serif font-bold text-xs text-[#1b2e24]">US Letter + Wax Seal</p>
                    <p className="text-[10px] text-[#547365] leading-snug">Storytelling, local folklore &amp; cinematic inspiration notes.</p>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenStampBook}
                    className="bg-[#faf6eb] hover:bg-white border border-[#dcd3b9] hover:border-[#1b2e24]/40 rounded-xl p-3 shadow-xs rotate-[1deg] hover:rotate-0 transition-all space-y-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-[#547365]">
                      <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-rose-800" /> Territory Sticker</span>
                      <span>→</span>
                    </div>
                    <p className="font-serif font-bold text-xs text-[#1b2e24]">Boundary-Cut Region</p>
                    <p className="text-[10px] text-[#547365] leading-snug">Cut to fit directly over that month’s region on your map.</p>
                  </button>

                  <button
                    type="button"
                    onClick={onExploreJournal}
                    className="bg-[#faf6eb] hover:bg-white border border-[#dcd3b9] hover:border-[#1b2e24]/40 rounded-xl p-3 shadow-xs rotate-[-1deg] hover:rotate-0 transition-all space-y-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-[#547365]">
                      <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-amber-700" /> Spirit + Map</span>
                      <span>→</span>
                    </div>
                    <p className="font-serif font-bold text-xs text-[#1b2e24]">Vinyl Spirit &amp; Month 1 Map</p>
                    <p className="text-[10px] text-[#547365] leading-snug">Collectible character sticker + free Japan Map in Month 1.</p>
                  </button>
                </div>

                <div className="text-center text-[10px] font-mono text-[#1b2e24]/80">
                  Packaged flat in a warm kraft/ivory envelope • Concept preview
                </div>
              </div>
            )}

            {/* SLIDE 2: Sample Letter Excerpt Card */}
            {activeSlide === 2 && (
              <div className="w-full h-full parchment-bg p-6 sm:p-8 flex flex-col justify-between text-left relative">
                <div className="flex items-center justify-between border-b border-[#eedba5] pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#547365]">
                      Sample Lore Letter Excerpt
                    </span>
                    <h4 className="font-serif font-bold text-base text-[#1b2e24]">
                      Month 01 &amp; 04 Preview • Hokkaido &amp; Sayama Hills
                    </h4>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-red-800/70 bg-red-50 flex items-center justify-center font-serif font-bold text-red-900 rotate-[-6deg]">
                    心
                  </div>
                </div>

                <div className="font-serif text-xs sm:text-sm text-[#1e2d24] leading-relaxed space-y-3 my-auto">
                  <p className="italic text-[#547365]">Dearest Traveler,</p>
                  <p>
                    Walk down the quiet dirt lanes where giant camphor trees cast cool morning shade over tea hills. Long before these landscapes appeared in beloved animated films, they were living sanctuaries tended by generations of villagers...
                  </p>
                  <p className="text-xs text-[#547365]">
                    Inside each envelope: the regional tale, local botanical notes, and your territory puzzle sticker to mark the journey.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#eedba5] text-[10px] font-mono text-[#547365]">
                  <span>Printed on US Letter ivory stock</span>
                  <button
                    type="button"
                    onClick={onOpenSampleLetter}
                    className="font-bold text-emerald-800 hover:underline cursor-pointer"
                  >
                    Read Full Sample Letter →
                  </button>
                </div>
              </div>
            )}

            {/* SLIDE 3: 12-Month Expedition Itinerary Card */}
            {activeSlide === 3 && (
              <div className="w-full h-full bg-[#faf6eb] p-5 sm:p-6 flex flex-col justify-between text-left">
                <div className="flex items-center justify-between border-b border-[#eedba5] pb-2.5">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#1b2e24]" />
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#1b2e24]">
                      The 12-Moon Route Across Japan
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={onExploreJournal}
                    className="text-[10px] font-mono font-bold text-emerald-800 hover:underline cursor-pointer"
                  >
                    Open Interactive Map →
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-auto py-2">
                  {(regionConfigs && regionConfigs.length > 0
                    ? [...regionConfigs].filter((r) => !r.isCustomArchive).sort((a, b) => a.month - b.month)
                    : REGIONS_METADATA
                  ).map((reg) => (
                    <button
                      type="button"
                      key={reg.region_id}
                      onClick={() => (onSelectRegionOnMap ? onSelectRegionOnMap(reg.region_id) : onExploreJournal())}
                      className={`px-2.5 py-2 rounded-xl border text-[11px] flex items-center gap-2 text-left transition-all cursor-pointer ${
                        reg.month === 1
                          ? "bg-[#1b2e24] text-white border-[#1b2e24] hover:bg-stone-800"
                          : "bg-white/80 text-[#1b2e24] border-[#eedba5] hover:border-[#1b2e24]/50 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          reg.month === 1 ? "text-[#f5dfb8]" : "text-[#547365]"
                        }`}
                      >
                        {String(reg.month).padStart(2, "0")}
                      </span>
                      <span className="font-serif font-semibold truncate">{reg.region_name}</span>
                    </button>
                  ))}
                </div>

                <p className="text-[10px] font-mono text-[#547365] text-center">
                  Start in Month 1 to receive the collectible map free • Later joiners can add it separately
                </p>
              </div>
            )}

            {/* Slide Dot Indicators */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/85 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#1b2e24]/15">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View gallery slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? "w-5 bg-[#1b2e24]" : "w-1.5 bg-[#1b2e24]/30 hover:bg-[#1b2e24]/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 4 Rounded Thumbnails */}
          <div className="grid grid-cols-4 gap-2.5">
            {[
              { id: 0, label: "Territory Map", icon: <MapIcon className="w-4 h-4" /> },
              { id: 1, label: "What's Inside", icon: <Sparkles className="w-4 h-4" /> },
              { id: 2, label: "Lore Letter", icon: <Mail className="w-4 h-4" /> },
              { id: 3, label: "12 Regions", icon: <Compass className="w-4 h-4" /> },
            ].map((thumb) => {
              const isSelected = activeSlide === thumb.id;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveSlide(thumb.id)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                    isSelected
                      ? "bg-[#1b2e24] text-[#faf6eb] border-[#1b2e24] shadow-xs"
                      : "bg-white text-[#1b2e24] border-[#1b2e24]/20 hover:border-[#1b2e24]/50"
                  }`}
                >
                  {thumb.icon}
                  <span className="text-[10px] font-serif font-semibold leading-tight">{thumb.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: High-Converting Product Buy Box */}
        <div className="lg:col-span-6 space-y-5 text-left">
          {/* Product Header & Live Price */}
          <div className="space-y-1.5">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1b2e24] tracking-tight">
              Kokoro Letters — Japan Mail Club
            </h1>
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="text-2xl font-serif font-bold text-[#1b2e24]">
                {priceDisplay.main}
              </span>
              {priceDisplay.strike && (
                <span className="text-sm font-serif text-[#547365] line-through">
                  {priceDisplay.strike}
                </span>
              )}
              {selection === "year-bundle" && (
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                  Save 17% (2 Months Free)
                </span>
              )}
            </div>
            <p className="text-xs text-[#547365]">
              {priceDisplay.unit} • Free India Speed Post / Worldwide Airmail
            </p>
          </div>

          {/* Shipping Region Switcher + Optional Tracked Toggle */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-xl border border-[#1b2e24]/20">
              <button
                type="button"
                onClick={() => onToggleDestination("India")}
                className={`py-2 px-3 rounded-lg text-xs font-serif transition-all cursor-pointer ${
                  destination === "India"
                    ? "bg-[#1b2e24] text-white font-bold shadow-xs"
                    : "text-[#547365] hover:text-[#1b2e24]"
                }`}
              >
                🇮🇳 India (₹899/mo)
              </button>
              <button
                type="button"
                onClick={() => onToggleDestination("International")}
                className={`py-2 px-3 rounded-lg text-xs font-serif transition-all cursor-pointer ${
                  destination === "International"
                    ? "bg-[#1b2e24] text-white font-bold shadow-xs"
                    : "text-[#547365] hover:text-[#1b2e24]"
                }`}
              >
                🌏 Worldwide ($12/mo)
              </button>
            </div>

            {destination === "International" && (
              <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white border border-[#1b2e24]/20 cursor-pointer hover:border-[#1b2e24]/40 transition-colors">
                <div className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={intlTracked}
                    onChange={(e) => onToggleIntlTracked(e.target.checked)}
                    className="rounded border-[#9cbfae] text-[#1b2e24] focus:ring-[#1b2e24]"
                  />
                  <span className="font-serif font-semibold text-[#1b2e24]">
                    Add Tracked Airmail (ITPS)
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold text-amber-900">
                  {trackedUpgradeStr}
                </span>
              </label>
            )}
          </div>

          {/* Stacked Plan Selector Cards (Myth Bridger Style) */}
          <div className="space-y-2.5">
            {/* Option 1: First Month */}
            <button
              type="button"
              onClick={() => onChangeSelection("first-month")}
              className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                selection === "first-month"
                  ? "bg-[#1b2e24] text-[#faf6eb] border-[#1b2e24] shadow-sm"
                  : "bg-white text-[#1b2e24] border-[#1b2e24]/20 hover:border-[#1b2e24]/50"
              }`}
            >
              <div className="space-y-0.5">
                <div className="font-serif font-bold text-sm">First Month Passage</div>
                <div className={`text-[11px] ${selection === "first-month" ? "text-[#e3ece8]" : "text-[#547365]"}`}>
                  Try Month 1 • Includes free Territory Map
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-serif font-bold text-sm">{standardLabel}</div>
              </div>
            </button>

            {/* Option 2: Whole Year Bundle */}
            <button
              type="button"
              onClick={() => onChangeSelection("year-bundle")}
              className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 relative ${
                selection === "year-bundle"
                  ? "bg-[#1b2e24] text-[#faf6eb] border-[#1b2e24] shadow-sm"
                  : "bg-white text-[#1b2e24] border-[#1b2e24]/20 hover:border-[#1b2e24]/50"
              }`}
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-sm">12-Moon Whole Year Bundle</span>
                  <span
                    className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                      selection === "year-bundle"
                        ? "bg-emerald-500 text-white"
                        : "bg-[#efe0c3] text-[#1b2e24]"
                    }`}
                  >
                    Save 17%
                  </span>
                </div>
                <div className={`text-[11px] ${selection === "year-bundle" ? "text-[#e3ece8]" : "text-[#547365]"}`}>
                  All 12 regional dispatches • 2 months free • Incl. Month 1 Map
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-serif font-bold text-sm">{bundleLabel}</div>
                <div className={`text-[10px] line-through ${selection === "year-bundle" ? "text-[#9cbfae]" : "text-stone-400"}`}>
                  {monthStrike}
                </div>
              </div>
            </button>

            {/* Option 3: Join Waitlist */}
            <button
              type="button"
              onClick={() => onChangeSelection("waitlist")}
              className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                selection === "waitlist"
                  ? "bg-[#1b2e24] text-[#faf6eb] border-[#1b2e24] shadow-sm"
                  : "bg-white text-[#1b2e24] border-[#1b2e24]/20 hover:border-[#1b2e24]/50"
              }`}
            >
              <div className="space-y-0.5">
                <div className="font-serif font-bold text-sm">Join the Free Waitlist</div>
                <div className={`text-[11px] ${selection === "waitlist" ? "text-[#e3ece8]" : "text-[#547365]"}`}>
                  No payment today • Get notified when Batch 01 is ready
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-serif font-bold text-sm">Free</div>
              </div>
            </button>
          </div>

          {/* Quantity Stepper + Primary CTA Row */}
          <div ref={ctaAnchorRef} className="flex items-stretch gap-2.5 pt-1">
            {selection !== "waitlist" && (
              <div className="flex items-center bg-white border border-[#1b2e24]/25 rounded-xl px-1.5">
                <button
                  type="button"
                  onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-[#1b2e24] hover:bg-stone-100 rounded-lg cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center font-mono text-xs font-bold text-[#1b2e24]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeQuantity(Math.min(5, quantity + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-[#1b2e24] hover:bg-stone-100 rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onPrimaryAction}
              className="flex-1 py-3.5 px-5 bg-[#46667c] hover:bg-[#385366] text-[#faf6eb] rounded-xl text-sm font-serif font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {selection === "waitlist"
                  ? "Join Free Waitlist"
                  : `Claim My Spot  |  ${priceDisplay.main}`}
              </span>
              {priceDisplay.strike && (
                <span className="text-xs line-through opacity-70 font-normal">
                  {priceDisplay.strike}
                </span>
              )}
            </button>
          </div>

          {/* Payment Badges + Regional Payment Callout Box */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono text-[#547365]">
              {[
                { label: "UPI", dest: "India" as const },
                { label: "Razorpay", dest: "India" as const },
                { label: "Visa", dest: destination },
                { label: "Mastercard", dest: destination },
                { label: "PayPal", dest: "International" as const },
              ].map((pm) => (
                <button
                  type="button"
                  key={pm.label}
                  onClick={() => (onOpenPayment ? onOpenPayment(pm.dest) : onPrimaryAction())}
                  className="px-2.5 py-1 rounded-md bg-white border border-[#1b2e24]/15 hover:border-[#1b2e24]/50 font-semibold text-[#1b2e24] transition-colors cursor-pointer"
                >
                  {pm.label}
                </button>
              ))}
            </div>

            <div className="bg-[#f3ead8] border-l-4 border-[#46667c] rounded-r-xl p-3 flex items-start gap-2.5 text-xs text-[#1b2e24]">
              <CreditCard className="w-4 h-4 text-[#46667c] shrink-0 mt-0.5" />
              <p className="leading-relaxed text-[11px]">
                <strong>Paying from India?</strong> Razorpay supports UPI, cards &amp; netbanking at ₹899. International travelers can check out globally via PayPal or cards.
              </p>
            </div>
          </div>

          {/* Product Description with Show More / Show Less */}
          <div className="pt-2 border-t border-[#1b2e24]/15 space-y-2 text-xs text-[#1e2d24] leading-relaxed">
            <p>
              Every month, a wax-sealed envelope leaves our desk carrying a story from one of Japan’s 12 scenic regions that inspired beloved Studio Ghibli worlds—from Hokkaido’s birch frost to Yakushima’s mossy cedars.
            </p>

            <div className={`relative ${!showFullDesc ? "max-h-20 overflow-hidden" : ""}`}>
              <p className="font-serif font-bold text-[#1b2e24] mt-1">Monthly envelopes include:</p>
              <ul className="list-disc pl-5 space-y-1 mt-1 text-[#547365]">
                <li>Scenic fine-art print of that month’s real-world Japanese landscape</li>
                <li>Boundary-cut regional sticker shaped to fit over that region on your map</li>
                <li>Collectible spirit character sticker</li>
                <li>Wax-sealed creator lore letter on US Letter ivory paper</li>
                <li>
                  <strong>Month 1 Exclusive:</strong> Envelope-sized Japan Territory Map included free for Month 1 joiners (sold separately later)
                </li>
              </ul>

              {!showFullDesc && (
                <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#faf8f5] to-transparent pointer-events-none" />
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowFullDesc((v) => !v)}
              className="text-xs font-serif font-bold underline text-[#1b2e24] hover:text-[#46667c] cursor-pointer"
            >
              {showFullDesc ? "Show less" : "Show more"}
            </button>
          </div>

          {/* Inline 2-Column Shipping & Schedule Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-y border-[#1b2e24]/15 text-xs text-[#1b2e24]">
            <button
              type="button"
              onClick={() => {
                setOpenFaqIdx(3);
                document.getElementById("buybox-faqs")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }}
              className="flex items-center gap-2 hover:text-[#46667c] transition-colors cursor-pointer text-left"
            >
              <Truck className="w-4 h-4 text-[#46667c] shrink-0" />
              <span className="font-medium underline-offset-2 hover:underline">
                {destination === "India"
                  ? "Free Tracked Speed Post (India)"
                  : intlTracked
                  ? "Tracked Airmail (ITPS)"
                  : "Standard Worldwide Airmail"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 hover:text-[#46667c] transition-colors cursor-pointer text-left"
            >
              <Mail className="w-4 h-4 text-[#46667c] shrink-0" />
              <span className="font-medium underline-offset-2 hover:underline">Ships 1st Week of Every Month</span>
            </button>
          </div>

          {/* Compact Buy-Box FAQ Accordion (Myth Bridger Style) */}
          <div id="buybox-faqs" className="divide-y divide-[#1b2e24]/15 border-b border-[#1b2e24]/15">
            {BUYBOX_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-serif font-bold text-[#1b2e24] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#547365] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#547365] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs text-[#547365] leading-relaxed pr-4">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
