import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookingJob } from '../types';
import {
  Scale,
  AlertCircle,
  CheckCircle2,
  FileText,
  User,
  ShieldAlert,
  ArrowRight,
  Split,
  Undo2,
} from 'lucide-react';

interface DisputeRoomProps {
  initialJobId?: string | null;
}

export const DisputeRoom: React.FC<DisputeRoomProps> = ({ initialJobId }) => {
  const { bookings, resolveDispute } = useApp();

  const disputedBookings = bookings.filter(
    (b) =>
      b.escrowStatus === 'IN_DISPUTE' ||
      b.escrowStatus === 'REFUNDED_TO_CUSTOMER' ||
      b.escrowStatus === 'SPLIT_SETTLED'
  );

  const [selectedJobId, setSelectedJobId] = useState<string>(
    initialJobId || (disputedBookings[0] ? disputedBookings[0].id : '')
  );

  const currentJob =
    bookings.find((b) => b.id === selectedJobId) || disputedBookings[0] || null;

  // Mediation resolution form state
  const [resolutionType, setResolutionType] = useState<'FULL_REFUND' | 'FULL_PAYOUT' | 'PARTIAL_SPLIT'>('PARTIAL_SPLIT');
  const [customerSplit, setCustomerSplit] = useState<number>(30); // percentage
  const [mediatorVerdict, setMediatorVerdict] = useState(
    'Artisan completed foundational framing, but doors had cosmetic laminate defects. Recommended 30% discount refund to customer and 70% labor payout to artisan.'
  );

  if (disputedBookings.length === 0 && !currentJob) {
    return (
      <section className="py-12 max-w-5xl mx-auto px-4 text-center">
        <div className="bg-white rounded-2xl border border-stone-200 p-12 max-w-lg mx-auto shadow-xs">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-stone-900 font-display">
            Zero Active Disputes
          </h2>
          <p className="text-xs text-stone-500 mt-1 leading-relaxed">
            All current marketplace jobs are progressing peacefully or have been released from Paystack escrow with mutual satisfaction.
          </p>
        </div>
      </section>
    );
  }

  const budget = currentJob ? currentJob.budgetNaira : 0;
  const customerRefundAmount =
    resolutionType === 'FULL_REFUND'
      ? budget
      : resolutionType === 'FULL_PAYOUT'
      ? 0
      : Math.round(budget * (customerSplit / 100));

  const providerPayoutAmount = budget - customerRefundAmount;

  const handleExecuteArbitration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentJob) return;

    resolveDispute(
      currentJob.id,
      resolutionType,
      customerRefundAmount,
      providerPayoutAmount,
      mediatorVerdict
    );
  };

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold mb-1">
          <Scale className="w-4 h-4 text-amber-600" />
          <span>Fair Trade &amp; Escrow Mediation Center</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 font-display">
          Dispute Resolution Room
        </h2>
        <p className="text-sm text-stone-600 mt-1 max-w-2xl">
          When a job is contested, escrow funds are frozen safely. Both customer and artisan present claims, reviewed by certified trade arbitrators.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left List of Disputed Jobs */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Contested Cases ({disputedBookings.length})
          </h3>

          <div className="space-y-2">
            {disputedBookings.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedJobId(b.id)}
                className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  (currentJob && currentJob.id === b.id) || selectedJobId === b.id
                    ? 'bg-amber-50/70 border-amber-400 shadow-sm'
                    : 'bg-white border-stone-200 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                  <span className="font-mono font-bold text-stone-900">{b.bookingRef}</span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                    b.escrowStatus === 'IN_DISPUTE'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-stone-100 text-stone-700'
                  }`}>
                    {b.escrowStatus === 'IN_DISPUTE' ? 'Active Mediation' : 'Resolved'}
                  </span>
                </div>

                <div className="text-sm font-bold text-stone-900 line-clamp-1">
                  {b.title}
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500 mt-2 pt-2 border-t border-stone-100 font-mono">
                  <span>{b.artisanName}</span>
                  <span className="font-bold text-stone-800 tabular-nums">
                    ₦{b.budgetNaira.toLocaleString()}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Active Case Details & Arbitration Controls */}
        {currentJob ? (
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-6">
            {/* Top Details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
              <div>
                <div className="text-xs text-stone-500 font-mono">
                  Case ID: {currentJob.dispute?.id || 'DISP-ACT'} &middot; Booking: {currentJob.bookingRef}
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-display mt-0.5">
                  {currentJob.title}
                </h3>
              </div>

              <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-right">
                <div className="text-[11px] text-amber-900 font-medium">Locked in Escrow</div>
                <div className="text-lg font-black text-amber-950 font-mono tabular-nums">
                  ₦{currentJob.budgetNaira.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Dispute Reason & Evidence Submitted */}
            <div className="space-y-3">
              <div className="p-4 bg-red-50/60 border border-red-200 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-900">
                    <ShieldAlert className="w-4 h-4 text-red-600" />
                    <span>Customer Claim: {currentJob.dispute?.reason || 'Work Quality Discrepancy'}</span>
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono">
                    Filed: {currentJob.dispute?.openedAt ? new Date(currentJob.dispute.openedAt).toLocaleDateString() : 'Recent'}
                  </span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {currentJob.dispute?.evidenceText || 'Customer reported defects during final inspection.'}
                </p>

                {currentJob.dispute?.evidenceImages && currentJob.dispute.evidenceImages.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-red-100 flex items-center gap-3">
                    <div className="w-24 h-24 rounded-lg overflow-hidden border border-red-200 shrink-0">
                      <img
                        src={currentJob.dispute.evidenceImages[0]}
                        alt="Evidence"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-xs text-stone-600">
                      <span className="font-semibold text-stone-800">Inspection Proof Attached</span>
                      <div className="text-[11px] text-stone-500 mt-0.5">
                        High-resolution photo evidence verified by time &amp; geolocation.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* The Parties */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <div className="text-stone-400 uppercase font-semibold text-[10px]">Complainant (Customer)</div>
                <div className="font-bold text-stone-900 mt-1">{currentJob.customerName}</div>
                <div className="text-stone-500 font-mono">{currentJob.customerPhone}</div>
                <div className="text-stone-500 mt-1">{currentJob.location}</div>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <div className="text-stone-400 uppercase font-semibold text-[10px]">Respondent (Artisan)</div>
                <div className="font-bold text-stone-900 mt-1">{currentJob.artisanName}</div>
                <div className="text-stone-500">{currentJob.artisanTrade}</div>
                <div className="text-emerald-700 font-medium mt-1">NIN &amp; Guild Vouched</div>
              </div>
            </div>

            {/* Mediation / Arbitration Controls */}
            {currentJob.escrowStatus === 'IN_DISPUTE' ? (
              <form
                onSubmit={handleExecuteArbitration}
                className="p-5 bg-stone-900 text-stone-100 rounded-2xl space-y-4 border border-stone-800"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Scale className="w-4 h-4" />
                  <span>Arbitrator Resolution Console</span>
                </div>

                {/* Settlement Type Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setResolutionType('PARTIAL_SPLIT')}
                    className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer font-semibold ${
                      resolutionType === 'PARTIAL_SPLIT'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    Split Settlement
                  </button>

                  <button
                    type="button"
                    onClick={() => setResolutionType('FULL_REFUND')}
                    className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer font-semibold ${
                      resolutionType === 'FULL_REFUND'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    100% Refund Customer
                  </button>

                  <button
                    type="button"
                    onClick={() => setResolutionType('FULL_PAYOUT')}
                    className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer font-semibold ${
                      resolutionType === 'FULL_PAYOUT'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    100% Release to Artisan
                  </button>
                </div>

                {/* Split percentage slider if split */}
                {resolutionType === 'PARTIAL_SPLIT' && (
                  <div className="p-3 bg-stone-800/80 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between text-stone-300">
                      <span>Customer Refund: <strong>{customerSplit}%</strong> (₦{customerRefundAmount.toLocaleString()})</span>
                      <span>Artisan Labor Payout: <strong>{100 - customerSplit}%</strong> (₦{providerPayoutAmount.toLocaleString()})</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={90}
                      step={5}
                      value={customerSplit}
                      onChange={(e) => setCustomerSplit(Number(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Official Arbitrator Finding &amp; Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={mediatorVerdict}
                    onChange={(e) => setMediatorVerdict(e.target.value)}
                    className="w-full p-2.5 bg-stone-800 border border-stone-700 rounded-lg text-xs text-white focus:border-amber-400 focus:outline-none"
                  ></textarea>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-stone-400 font-mono">
                    Automated Paystack disbursement upon confirmation
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Execute Binding Resolution</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Case Formally Resolved &amp; Funds Disbursed</span>
                </div>
                <p className="text-stone-700">
                  {currentJob.dispute?.resolutionSummary || 'Arbitration settled by mutual escrow release.'}
                </p>
                <div className="text-[11px] text-stone-500 font-mono pt-1">
                  Refund to Customer: ₦{currentJob.dispute?.settlementCustomerAmount?.toLocaleString() || '0'} &middot; Payout to Artisan: ₦{currentJob.dispute?.settlementProviderAmount?.toLocaleString() || currentJob.budgetNaira.toLocaleString()}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
};
