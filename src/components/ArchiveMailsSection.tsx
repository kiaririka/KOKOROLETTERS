import React from "react";
import { Archive, ArrowRight, BookOpen, MapPin, Sparkles } from "lucide-react";
import { RegionConfig } from "../types.ts";
import { SupportedCurrency, INTERNATIONAL_CURRENCIES } from "../currencyService.ts";
import { getMonthName } from "../data/lore.ts";

interface ArchiveMailsSectionProps {
  regionConfigs: RegionConfig[];
  destination: "India" | "International";
  selectedCurrency: SupportedCurrency;
  onOrderArchive: (region: RegionConfig) => void;
  onPreviewLore: (region: RegionConfig) => void;
  onJoinMonth1?: () => void;
}

export default function ArchiveMailsSection({
  regionConfigs,
  destination,
  selectedCurrency,
  onOrderArchive,
  onPreviewLore,
  onJoinMonth1,
}: ArchiveMailsSectionProps) {
  const archivedItems = regionConfigs
    .filter((r) => Boolean(r.isArchived))
    .sort((a, b) => a.month - b.month);

  const formatArchivePrice = (reg: RegionConfig) => {
    if (destination === "India") {
      return `₹${(reg.archivePriceINR ?? 999).toLocaleString("en-IN")}`;
    }
    const intlCode = selectedCurrency === "INR" ? "USD" : selectedCurrency;
    const curr = INTERNATIONAL_CURRENCIES[intlCode] || INTERNATIONAL_CURRENCIES.USD;
    const ratio = (curr.standardMonthly || 12) / 12;
    const usdPrice = reg.archivePriceUSD ?? 15;
    return `${curr.symbol}${Math.round(usdPrice * ratio).toLocaleString()}`;
  };

  return (
    <section id="archive-month-mails" className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e3ece8] pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#547365] bg-[#e3ece8] px-2.5 py-0.5 rounded-full">
            <Archive className="w-3 h-3" />
            <span>Past Editions • Order Separately</span>
          </span>
          <h3 className="text-2xl font-serif font-bold text-[#1b2e24]">
            Archive Month Mails
          </h3>
          <p className="text-xs text-[#547365] max-w-xl">
            Missed an earlier month’s journey? Order any archived regional dispatch individually as a one-time parcel—no subscription needed.
          </p>
        </div>

        <span className="text-[11px] font-mono text-[#547365]">
          {archivedItems.length} {archivedItems.length === 1 ? "archive edition" : "archive editions"} available
        </span>
      </div>

      {archivedItems.length === 0 ? (
        <div className="bg-[#faf6eb] border-2 border-dashed border-[#dcd3b9] rounded-3xl p-8 text-center space-y-3">
          <div className="w-11 h-11 rounded-full bg-white border border-[#eedba5] flex items-center justify-center mx-auto text-[#547365]">
            <Sparkles className="w-5 h-5 text-amber-700" />
          </div>
          <h4 className="font-serif font-bold text-base text-[#1b2e24]">
            First Batch Is Opening Soon
          </h4>
          <p className="text-xs text-[#547365] max-w-md mx-auto leading-relaxed">
            Past monthly dispatches will appear right here after Month 1 concludes so travelers who join later can order missed regions—and the envelope-sized Territory Map—separately.
          </p>
          {onJoinMonth1 && (
            <button
              type="button"
              onClick={onJoinMonth1}
              className="px-5 py-2.5 bg-[#1b2e24] hover:bg-stone-800 text-white rounded-xl text-xs font-serif font-bold transition-colors cursor-pointer"
            >
              Join Month 1 (Includes Free Map)
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {archivedItems.map((reg) => (
            <div
              key={reg.region_id}
              className="bg-white rounded-3xl border border-[#eedba5] overflow-hidden vintage-shadow flex flex-col justify-between hover:border-[#9cbfae] transition-all group"
            >
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src={reg.assets_url}
                  alt={reg.region_name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[#1b2e24] text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full">
                  Month {String(reg.month).padStart(2, "0")} • {getMonthName(reg.month)}
                </span>

                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h4 className="font-serif font-bold text-lg leading-tight flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#f5dfb8]" />
                      <span>{reg.region_name}</span>
                    </h4>
                    {reg.subtitle && (
                      <p className="text-[11px] text-[#f5dfb8]">{reg.subtitle}</p>
                    )}
                  </div>
                  <span className="font-serif font-bold text-sm bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-xl">
                    {formatArchivePrice(reg)}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-[#547365] leading-relaxed line-clamp-3">
                  {reg.lore_content}
                </p>

                <div className="flex gap-2 pt-2 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => onPreviewLore(reg)}
                    className="px-3 py-2 rounded-xl border border-[#eedba5] bg-[#faf6eb] hover:bg-[#eedba5]/40 text-[#1b2e24] text-xs font-serif font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOrderArchive(reg)}
                    className="flex-1 py-2 px-3 bg-[#1b2e24] hover:bg-stone-800 text-white rounded-xl text-xs font-serif font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Order Archive Mail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
