import React from 'react';
import { IMAGES } from '../mockData';
import { ShieldCheck, Lock, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onFindArtisans: () => void;
  onViewEscrow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onFindArtisans, onViewEscrow }) => {
  return (
    <section className="relative overflow-hidden bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Lagos &middot; Abuja &middot; Port Harcourt</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-300">Nigeria's Escrow-Protected Artisan Network</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display leading-[1.1] text-balance">
              Never pay upfront to an artisan again.
              <span className="block text-emerald-400 font-normal mt-1">
                Your money stays in Escrow until the job is done.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed font-normal">
              Classifieds list unverified numbers. Amana protects both sides:
              artisans undergo government NIN verification, trade testing, and community elder vouching,
              while your project fee is held securely in Paystack Escrow until you inspect and sign off.
            </p>

            {/* Quick Proof Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-stone-800/80">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-stone-200 text-sm font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>NIN &amp; Guild Vetted</span>
                </div>
                <p className="text-xs text-stone-400">
                  Identity, past workshop photos &amp; union guarantor vouching.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-stone-200 text-sm font-semibold">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Paystack Escrow</span>
                </div>
                <p className="text-xs text-stone-400">
                  Card, USSD &amp; direct transfer. Released strictly on your satisfaction.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-stone-200 text-sm font-semibold">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>2-Sided Referrals</span>
                </div>
                <p className="text-xs text-stone-400">
                  ₦1,000 friend discounts + up to 15% recruiter affiliate commissions.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onFindArtisans}
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-sm rounded-lg transition-all shadow-md hover:shadow-emerald-500/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Hire a Verified Artisan</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onViewEscrow}
                className="px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-sm rounded-lg border border-stone-700 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>Track Active Escrow Jobs</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 shadow-2xl">
              <img
                src={IMAGES.hero}
                alt="Verified Nigerian solar and electrical technical artisan at work in Lagos"
                className="w-full h-80 sm:h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"></div>

              {/* Overlaid Escrow Badge Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-stone-900/90 backdrop-blur-md border border-stone-700/80 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Live Escrow Guarantee</span>
                  </div>
                  <span className="font-mono text-stone-300 tabular-nums">₦194,250 Secured</span>
                </div>
                <div className="text-stone-300 text-[13px] font-medium leading-snug">
                  5kVA Hybrid Solar Installation &middot; Lekki Phase 1
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-400 pt-1 border-t border-stone-800">
                  <span>Paystack Ref: PSTK_ESCROW_99214710</span>
                  <span className="text-emerald-400 font-semibold">Artisan Vouched (LECA Guild)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
