import React from 'react';
import { ShieldCheck, Lock, Award, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-emerald-500 rounded-sm flex items-center justify-center text-stone-950 font-black text-sm">
                A
              </span>
              <span className="text-lg font-black text-white font-display">Amana</span>
            </div>
            <p className="text-stone-400 leading-relaxed text-[11px]">
              Bridging the trust gap in the Nigerian informal services sector. Vetted artisans, Paystack escrow custody, and community union guarantor vouching.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-stone-500 font-mono">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Payments held in Paystack Escrow Vault</span>
            </div>
          </div>

          {/* Trade Categories */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Verified Services
            </h4>
            <ul className="space-y-1.5 text-[11px] text-stone-400">
              <li>Solar &amp; Hybrid Inverters</li>
              <li>Residential Electrical Reticulation</li>
              <li>High-Pressure Italian PPR Plumbing</li>
              <li>Custom HDF Cabinetry &amp; Woodwork</li>
              <li>Split AC &amp; HVAC Refrigeration</li>
              <li>Perkins &amp; Mikano Generator Repair</li>
            </ul>
          </div>

          {/* Trust & Guarantee */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Trust &amp; Verification
            </h4>
            <ul className="space-y-1.5 text-[11px] text-stone-400">
              <li>NIMC National Identification (NIN)</li>
              <li>Bank BVN Match Check</li>
              <li>Ministry of Labour Trade Test Level 1/2</li>
              <li>Community Guild &amp; CDA Endorsement</li>
              <li>Neutral Dispute Arbitration Council</li>
            </ul>
          </div>

          {/* Affiliate & Coverage */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Coverage &amp; Affiliates
            </h4>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              Operating across Lagos (Lekki, Ikoyi, Ikeja, Yaba, Surulere), Abuja (Wuse 2, Maitama, Garki), and Port Harcourt (GRA).
            </p>
            <div className="pt-2 text-[11px] text-emerald-400 font-medium">
              Are you a trade leader or hardware dealer? Earn up to 15% recruiter affiliate commissions.
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500">
          <div>
            &copy; 2026 Amana Technologies Nigeria Limited. Built with Paystack &amp; Express architecture.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Escrow Terms</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Dispute Policy</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Recruiter Affiliate Agreement</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
