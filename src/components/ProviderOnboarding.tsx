import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TradeCategory, City } from '../types';
import { ShieldCheck, Award, Users, CheckCircle, ArrowRight, Lock } from 'lucide-react';

interface ProviderOnboardingProps {
  onComplete: () => void;
}

const TRADES: TradeCategory[] = [
  'Solar & Inverters',
  'Electrical',
  'Plumbing',
  'Carpentry & Woodwork',
  'AC & Refrigeration',
  'Painting & Screeding',
  'Generator Repair',
  'Tiling & Masonry',
];

const CITIES: City[] = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Enugu'];

export const ProviderOnboarding: React.FC<ProviderOnboardingProps> = ({ onComplete }) => {
  const { registerArtisan } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+234 ');
  const [trade, setTrade] = useState<TradeCategory>('Solar & Inverters');
  const [city, setCity] = useState<City>('Lagos');
  const [area, setArea] = useState('Lekki Phase 1');
  const [baseRate, setBaseRate] = useState<number>(20000);
  const [nin, setNin] = useState('2849104821');
  const [tradeCert, setTradeCert] = useState('Federal Ministry of Labour Trade Test Grade 1');
  const [about, setAbout] = useState('');
  const [connectorCode, setConnectorCode] = useState('ALABA-CHIEF-01');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !nin) return;

    registerArtisan(
      name,
      phone,
      trade,
      city,
      area,
      about || `Certified technician specializing in ${trade} installations and emergency diagnostics.`,
      baseRate,
      nin,
      tradeCert,
      connectorCode.trim() || undefined
    );
    onComplete();
  };

  return (
    <section className="py-10 max-w-3xl mx-auto px-4 sm:px-6">
      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="bg-stone-900 text-white p-6 sm:p-8 space-y-2 border-b border-stone-800">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Artisan Verification &amp; Vouching Intake</span>
          </div>
          <h2 className="text-2xl font-bold font-display">
            Join Nigeria's Escrow-Protected Artisan Guild
          </h2>
          <p className="text-xs text-stone-300 max-w-lg leading-relaxed">
            Stop losing money to clients who refuse to pay after the work is done. On Amana, clients fund Paystack Escrow before you purchase materials or set foot on site.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 pb-1 border-b border-stone-100">
              1. Identity &amp; Contact Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Full Name (as registered with NIN / Bank)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Babatunde Oladipo Fashola"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nigerian Phone Number (WhatsApp Enabled)
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  National Identification Number (NIN - 11 Digits)
                </label>
                <input
                  type="text"
                  required
                  maxLength={11}
                  value={nin}
                  onChange={(e) => setNin(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
                <span className="text-[10px] text-stone-400">
                  Instant NIMC database verification check
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Recruiter Connector Code (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. ALABA-CHIEF-01"
                  value={connectorCode}
                  onChange={(e) => setConnectorCode(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono uppercase bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
                <span className="text-[10px] text-emerald-700">
                  If referred by an association head or friend, enter code for onboarding priority.
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 pb-1 border-b border-stone-100">
              2. Trade, Jurisdiction &amp; Rates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Primary Trade
                </label>
                <select
                  value={trade}
                  onChange={(e) => setTrade(e.target.value as TradeCategory)}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-900 font-medium"
                >
                  {TRADES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  State / City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as City)}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-900 font-medium"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Base Area / Neighborhood
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Yaba, Surulere, Lekki..."
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Accredited Certification / Trade Body
                </label>
                <input
                  type="text"
                  value={tradeCert}
                  onChange={(e) => setTradeCert(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Base Job Rate (₦ NGN)
                </label>
                <input
                  type="number"
                  min={5000}
                  step={1000}
                  value={baseRate}
                  onChange={(e) => setBaseRate(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs font-mono bg-stone-50 border border-stone-200 rounded-lg text-stone-900 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Experience &amp; Specialization Summary
              </label>
              <textarea
                rows={3}
                placeholder="List key tools, special inverters, pipe types, or woodwork finishes you master..."
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
              ></textarea>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-xs text-emerald-950">
            <Lock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Amana Escrow Guarantee for Artisans</div>
              <p className="mt-0.5 text-stone-700">
                You will never be asked to mobilize without full customer deposit locked in Paystack Escrow. When work is completed, funds release directly to your Nigerian bank account.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onComplete}
              className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>Submit for Guild Verification</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
