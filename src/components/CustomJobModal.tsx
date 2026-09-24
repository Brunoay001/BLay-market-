import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TradeCategory, City } from '../types';
import { X, Lock, ShieldCheck } from 'lucide-react';

interface CustomJobModalProps {
  onClose: () => void;
  onSuccess: (bookingId: string, amount: number) => void;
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

export const CustomJobModal: React.FC<CustomJobModalProps> = ({ onClose, onSuccess }) => {
  const { artisans, createBooking } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [trade, setTrade] = useState<TradeCategory>('Solar & Inverters');
  const [city, setCity] = useState<City>('Lagos');
  const [location, setLocation] = useState('Lekki Phase 1, Lagos');
  const [budget, setBudget] = useState<number>(45000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || budget <= 0) return;

    // Pick best matching verified artisan for this trade
    const matchingArtisan =
      artisans.find((a) => a.trade === trade && a.city === city) || artisans[0];

    const newBooking = createBooking(
      matchingArtisan,
      title,
      description,
      location,
      city,
      budget,
      false
    );

    onSuccess(newBooking.id, newBooking.totalAmountNaira);
    onClose();
  };

  const platformFee = Math.round(budget * 0.05);
  const total = budget + platformFee;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200">
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold font-display">
              Request Verified Service with Paystack Escrow
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Job / Task Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Replace Inverter Batteries & Rewire Changeover"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg text-stone-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Trade Required
              </label>
              <select
                value={trade}
                onChange={(e) => setTrade(e.target.value as TradeCategory)}
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg text-stone-900 font-medium"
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
                City / State
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value as City)}
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg text-stone-900 font-medium"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Exact Address / Street
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg text-stone-900"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Scope of Work
            </label>
            <textarea
              rows={3}
              placeholder="State issues, measurements, preferred brands..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg text-stone-900"
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Agreed Budget (₦ NGN)
            </label>
            <input
              type="number"
              min={5000}
              step={1000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm font-mono bg-stone-50 border border-stone-300 rounded-lg text-stone-900 tabular-nums"
            />
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs space-y-1 font-mono">
            <div className="flex justify-between text-stone-600">
              <span>Agreed Labor Budget:</span>
              <span>₦{budget.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>5% Escrow Protection Fee:</span>
              <span>₦{platformFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-stone-950 pt-1.5 border-t border-stone-200 text-sm">
              <span>Total Payable into Escrow:</span>
              <span className="text-emerald-700">₦{total.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Create &amp; Fund Escrow</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
