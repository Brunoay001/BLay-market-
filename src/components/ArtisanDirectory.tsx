import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Artisan, TradeCategory, City } from '../types';
import {
  Search,
  MapPin,
  Star,
  ShieldCheck,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

interface ArtisanDirectoryProps {
  onSelectArtisan: (artisan: Artisan) => void;
  onPostJobDirect: () => void;
}

const TRADES: (TradeCategory | 'All Trades')[] = [
  'All Trades',
  'Solar & Inverters',
  'Electrical',
  'Plumbing',
  'Carpentry & Woodwork',
  'AC & Refrigeration',
  'Painting & Screeding',
  'Generator Repair',
  'Tiling & Masonry',
];

const CITIES: (City | 'All Cities')[] = [
  'All Cities',
  'Lagos',
  'Abuja',
  'Port Harcourt',
  'Ibadan',
  'Enugu',
];

export const ArtisanDirectory: React.FC<ArtisanDirectoryProps> = ({
  onSelectArtisan,
  onPostJobDirect,
}) => {
  const { artisans } = useApp();
  const [selectedTrade, setSelectedTrade] = useState<string>('All Trades');
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');
  const [searchQuery, setSearchQuery] = useState('');
  const [vouchedOnly, setVouchedOnly] = useState(false);

  const filteredArtisans = artisans.filter((artisan) => {
    if (selectedTrade !== 'All Trades' && artisan.trade !== selectedTrade) return false;
    if (selectedCity !== 'All Cities' && artisan.city !== selectedCity) return false;
    if (vouchedOnly && artisan.communityVouches.length === 0) return false;
    if (
      searchQuery &&
      !artisan.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !artisan.trade.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !artisan.area.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-1">
            <span>Verified Talent Directory</span>
            <span aria-hidden="true">&middot;</span>
            <span>Escrow Guaranteed</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 font-display">
            Vetted Nigerian Artisans &amp; Technical Contractors
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl">
            Every craftsman is checked for government NIN, trade certifications, and backed by verifiable community union vouching.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPostJobDirect}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <span>Custom Job Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 mb-8 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Box */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name, trade (e.g. Solar, Inverter, Plumbing) or area (Lekki, Ikeja, Wuse)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-stone-900"
            />
          </div>

          {/* City Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full py-2 px-3 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-stone-900 font-medium"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All Cities' ? 'All Locations (Nigeria)' : c}
                </option>
              ))}
            </select>
          </div>

          {/* Vouched Toggle Button */}
          <div className="md:col-span-3 flex items-center">
            <button
              onClick={() => setVouchedOnly(!vouchedOnly)}
              className={`w-full py-2 px-3 text-xs font-semibold rounded-lg border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                vouchedOnly
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              <span>Community Vouched Only ({vouchedOnly ? 'ON' : 'OFF'})</span>
            </button>
          </div>
        </div>

        {/* Trade Segmented Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
          {TRADES.map((trade) => (
            <button
              key={trade}
              onClick={() => setSelectedTrade(trade)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition-colors cursor-pointer shrink-0 ${
                selectedTrade === trade
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              {trade}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      {filteredArtisans.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-200 p-8">
          <ShieldCheck className="w-12 h-12 text-stone-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-stone-900">No artisans found</h3>
          <p className="text-sm text-stone-500 mt-1 max-w-sm mx-auto">
            Try resetting your trade filter or location search to view other verified technical service providers.
          </p>
          <button
            onClick={() => {
              setSelectedTrade('All Trades');
              setSelectedCity('All Cities');
              setSearchQuery('');
              setVouchedOnly(false);
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold bg-stone-900 text-white rounded-lg hover:bg-stone-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtisans.map((artisan) => (
            <div
              key={artisan.id}
              className="bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-stone-300 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              {/* Card Media Header */}
              <div className="relative h-48 bg-stone-100 overflow-hidden">
                <img
                  src={artisan.avatar}
                  alt={artisan.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent"></div>

                {/* Status Badges Overlay */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 bg-stone-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[11px] font-medium border border-stone-700/50">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>NIN Verified</span>
                  </div>

                  {artisan.communityVouches.length > 0 && (
                    <div className="flex items-center gap-1 bg-emerald-900/90 backdrop-blur-sm text-emerald-200 px-2 py-1 rounded-md text-[11px] font-semibold border border-emerald-600/50">
                      <Award className="w-3 h-3 text-emerald-300" />
                      <span>{artisan.communityVouches.length} Guild Vouches</span>
                    </div>
                  )}
                </div>

                {/* Trade and Location Tag in image bottom */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    {artisan.trade}
                  </div>
                  <h3 className="text-lg font-bold font-display leading-tight truncate">
                    {artisan.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  {/* Location & Experience */}
                  <div className="flex items-center justify-between text-xs text-stone-500 pb-2 border-b border-stone-100">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="truncate max-w-[170px]">{artisan.area}, {artisan.city}</span>
                    </div>
                    <span>{artisan.experienceYears} yrs practice</span>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-stone-600 line-clamp-2 mt-2 leading-relaxed">
                    {artisan.about}
                  </p>

                  {/* Vouch Snippet */}
                  {artisan.communityVouches.length > 0 && (
                    <div className="mt-3 p-2 bg-stone-50 rounded-lg border border-stone-100 text-[11px] space-y-1">
                      <div className="flex items-center gap-1 font-semibold text-stone-700">
                        <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{artisan.communityVouches[0].voucherRole}</span>
                      </div>
                      <p className="text-stone-500 italic line-clamp-1">
                        "{artisan.communityVouches[0].comment}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Footer: Metrics & CTA */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-stone-400 font-medium">Standard Rate</div>
                    <div className="text-sm font-extrabold text-stone-900 font-mono tabular-nums">
                      ₦{artisan.baseRatePerHour.toLocaleString()}
                      <span className="text-xs font-normal text-stone-500"> /job base</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectArtisan(artisan)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <span>View &amp; Book</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
