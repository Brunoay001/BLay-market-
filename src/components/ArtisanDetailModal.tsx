import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Artisan } from '../types';
import {
  X,
  ShieldCheck,
  CheckCircle,
  MapPin,
  Clock,
  Award,
  Users,
  Briefcase,
  Lock,
  PlusCircle,
  Tag,
} from 'lucide-react';

interface ArtisanDetailModalProps {
  artisan: Artisan;
  onClose: () => void;
  onProceedToBooking: (bookingData: {
    title: string;
    description: string;
    location: string;
    city: any;
    budget: number;
    useReferralDiscount: boolean;
  }) => void;
}

export const ArtisanDetailModal: React.FC<ArtisanDetailModalProps> = ({
  artisan,
  onClose,
  onProceedToBooking,
}) => {
  const { customerReferral, addCommunityVouch } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'portfolio' | 'vouches' | 'book'>('profile');

  // Booking Form State
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobLocation, setJobLocation] = useState(`${artisan.area}, ${artisan.city}`);
  const [budgetNaira, setBudgetNaira] = useState<number>(artisan.baseRatePerHour * 2);
  const [useDiscount, setUseDiscount] = useState(customerReferral.creditsEarnedNaira >= 1000);

  // Vouch Form State
  const [isVouching, setIsVouching] = useState(false);
  const [vouchName, setVouchName] = useState('');
  const [vouchRole, setVouchRole] = useState('');
  const [vouchRelationship, setVouchRelationship] = useState('');
  const [vouchComment, setVouchComment] = useState('');

  const handleVouchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vouchName || !vouchComment) return;
    addCommunityVouch(artisan.id, vouchName, vouchRole || 'Verified Client / Connector', vouchRelationship || 'Contractor client', vouchComment);
    setIsVouching(false);
    setVouchName('');
    setVouchComment('');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle || budgetNaira <= 0) return;
    onProceedToBooking({
      title: jobTitle,
      description: jobDescription || `Service booking for ${artisan.trade}`,
      location: jobLocation,
      city: artisan.city,
      budget: budgetNaira,
      useReferralDiscount: useDiscount,
    });
  };

  const platformFee = Math.round(budgetNaira * 0.05);
  const discountAmount = useDiscount && customerReferral.creditsEarnedNaira >= 1000 ? 1000 : 0;
  const totalPayable = Math.max(0, budgetNaira - discountAmount + platformFee);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
        {/* Header with image banner */}
        <div className="relative h-44 bg-stone-900 overflow-hidden shrink-0">
          <img
            src={artisan.avatar}
            alt={artisan.name}
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent"></div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {artisan.trade} &middot; {artisan.city}
              </div>
              <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                <span>{artisan.name}</span>
                <span className="inline-flex items-center gap-1 text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-mono font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  NIN Vetted
                </span>
              </h2>
            </div>
            <div className="text-right hidden sm:block">
              <div className="text-xs text-stone-300">Escrow Success Rate</div>
              <div className="text-lg font-bold text-emerald-400 font-mono tabular-nums">
                {artisan.escrowSuccessRate}%
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-stone-200 px-6 bg-stone-50 shrink-0 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Profile &amp; Credentials
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'portfolio'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Verified Past Work ({artisan.portfolio.length})
          </button>
          <button
            onClick={() => setActiveTab('vouches')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'vouches'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Community &amp; Union Vouches ({artisan.communityVouches.length})
          </button>
          <button
            onClick={() => setActiveTab('book')}
            className={`py-3 px-4 border-b-2 transition-colors ml-auto flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'book'
                ? 'border-emerald-600 text-emerald-800 font-bold'
                : 'border-transparent text-emerald-700 hover:text-emerald-900 font-bold'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Hire with Escrow</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Trust Indicators Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="text-[11px] text-stone-500 font-medium">National Identity (NIN)</div>
                  <div className="text-xs font-bold text-stone-900 font-mono mt-0.5 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{artisan.ninMasked}</span>
                  </div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="text-[11px] text-stone-500 font-medium">Bank BVN Match</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Active</span>
                  </div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="text-[11px] text-stone-500 font-medium">Jobs Through Escrow</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5 font-mono">
                    {artisan.completedJobsCount} completed
                  </div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="text-[11px] text-stone-500 font-medium">Field Experience</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5 font-mono">
                    {artisan.experienceYears} Years
                  </div>
                </div>
              </div>

              {/* Trade Certification */}
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-start gap-3">
                <Award className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    Official Trade Test Certification
                  </div>
                  <div className="text-sm font-semibold text-stone-900 mt-0.5">
                    {artisan.tradeTestCert}
                  </div>
                  <p className="text-xs text-stone-600 mt-1">
                    Verified through the Federal Ministry of Labour or accredited vocational technical council.
                  </p>
                </div>
              </div>

              {/* About description */}
              <div>
                <h3 className="text-sm font-bold text-stone-900 mb-2">Artisan Bio &amp; Specialization</h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {artisan.about}
                </p>
              </div>

              {/* Area Covered */}
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                <span>Operating base: <strong className="text-stone-800">{artisan.area}, {artisan.city}</strong> (Surrounding neighborhoods within 25km)</span>
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-stone-900">Verified Past Installations &amp; Work</h3>
                <span className="text-xs text-stone-500">Documented on-site proof</span>
              </div>

              {artisan.portfolio.length === 0 ? (
                <div className="text-center py-8 text-stone-500 text-xs">
                  No portfolio images uploaded yet for this artisan.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {artisan.portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="border border-stone-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-44 object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="p-3 space-y-1">
                        <div className="text-xs font-bold text-stone-900 leading-snug">
                          {item.title}
                        </div>
                        <p className="text-xs text-stone-600 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-stone-400 pt-2 border-t border-stone-100">
                          <span>{item.location}</span>
                          <span>{item.completedDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'vouches' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-stone-900">Community &amp; Guild Vouching</h3>
                  <p className="text-xs text-stone-500">
                    Local trade union leaders, facility managers, and estate CDAs vouching for integrity.
                  </p>
                </div>

                <button
                  onClick={() => setIsVouching(!isVouching)}
                  className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Add Vouch</span>
                </button>
              </div>

              {/* Add Vouch Form */}
              {isVouching && (
                <form onSubmit={handleVouchSubmit} className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                  <div className="text-xs font-bold text-emerald-900">Endorse this Artisan</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alhaji Mustapha Sanusi"
                        value={vouchName}
                        onChange={(e) => setVouchName(e.target.value)}
                        className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Your Title / Trade Role</label>
                      <input
                        type="text"
                        placeholder="e.g. Chairman, Hardware Union / Estate Resident"
                        value={vouchRole}
                        onChange={(e) => setVouchRole(e.target.value)}
                        className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Endorsement Note</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Attest to their punctuality, honesty with materials, and workmanship..."
                      value={vouchComment}
                      onChange={(e) => setVouchComment(e.target.value)}
                      className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs text-stone-900"
                    ></textarea>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsVouching(false)}
                      className="px-3 py-1.5 text-xs text-stone-600 hover:text-stone-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 cursor-pointer"
                    >
                      Submit Verification Vouch
                    </button>
                  </div>
                </form>
              )}

              {/* Vouch List */}
              <div className="space-y-3">
                {artisan.communityVouches.map((vouch) => (
                  <div
                    key={vouch.id}
                    className="p-4 bg-white border border-stone-200 rounded-xl space-y-2 shadow-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs font-bold text-stone-900">{vouch.voucherName}</div>
                        <div className="text-[11px] text-emerald-800 font-medium">{vouch.voucherRole}</div>
                      </div>
                      <span className="text-[10px] text-stone-400">{vouch.date}</span>
                    </div>
                    <p className="text-xs text-stone-700 italic bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                      "{vouch.comment}"
                    </p>
                    <div className="text-[10px] text-stone-400">
                      Guarantor relationship: {vouch.relationship} &middot; Contact masked ({vouch.phoneOrContactMasked})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'book' && (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3 flex items-center gap-2.5 text-xs text-emerald-900">
                <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  <strong>100% Paystack Escrow Protection:</strong> Your funds will not touch the artisan until you inspect and authorize release.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1">
                  Job / Task Summary
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5kVA Solar Inverter Installation, Pipe Repiping, Kitchen Cabinets..."
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1">
                  Detailed Scope &amp; Specifications
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the exact requirements, materials provided, special electrical or plumbing specs..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none text-stone-900"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-800 mb-1">
                    Job Location in Nigeria
                  </label>
                  <input
                    type="text"
                    required
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-500 text-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-800 mb-1">
                    Agreed Artisan Labor Fee (₦ NGN)
                  </label>
                  <input
                    type="number"
                    required
                    min={5000}
                    step={1000}
                    value={budgetNaira}
                    onChange={(e) => setBudgetNaira(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-500 text-stone-900 tabular-nums"
                  />
                </div>
              </div>

              {/* Referral Credit Toggle */}
              {customerReferral.creditsEarnedNaira >= 1000 && (
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="font-semibold text-stone-900">Apply ₦1,000 Customer Referral Discount</div>
                      <div className="text-stone-500">Available reward balance: ₦{customerReferral.creditsEarnedNaira.toLocaleString()}</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={useDiscount}
                    onChange={(e) => setUseDiscount(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                </div>
              )}

              {/* Cost Summary Breakdown */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between text-stone-600">
                  <span>Artisan Labor Escrow:</span>
                  <span className="tabular-nums">₦{budgetNaira.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Referral Credit Applied:</span>
                    <span className="tabular-nums">-₦{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>5% Amana Escrow &amp; Guarantee Fee:</span>
                  <span className="tabular-nums">₦{platformFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-stone-950 font-bold pt-2 border-t border-stone-200 text-sm">
                  <span>Total Payable into Escrow:</span>
                  <span className="text-emerald-700 tabular-nums">₦{totalPayable.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Deposit ₦{totalPayable.toLocaleString()} with Paystack Escrow</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="p-4 bg-stone-100 border-t border-stone-200 px-6 flex items-center justify-between text-xs text-stone-600 shrink-0">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-emerald-700" />
            <span>Escrow backed by Paystack &middot; Dispute mediation guaranteed</span>
          </div>

          {activeTab !== 'book' && (
            <button
              onClick={() => setActiveTab('book')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>Proceed to Escrow Booking</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
