import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookingJob, EscrowStatus } from '../types';
import {
  Lock,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Send,
  Upload,
  Eye,
  FileCheck,
  Building,
} from 'lucide-react';

interface EscrowTrackerProps {
  onOpenDispute: (bookingId: string) => void;
  onOpenDisputeRoom: (bookingId: string) => void;
}

export const EscrowTracker: React.FC<EscrowTrackerProps> = ({
  onOpenDispute,
  onOpenDisputeRoom,
}) => {
  const {
    role,
    bookings,
    fundEscrow,
    startJobWork,
    requestJobInspection,
    releaseEscrow,
    openPaystackCheckout,
  } = useApp();

  const [filter, setFilter] = useState<string>('ALL');
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [milestoneNote, setMilestoneNote] = useState('');

  const filteredBookings = bookings.filter((b) => {
    if (filter === 'ALL') return true;
    if (filter === 'ACTIVE')
      return (
        b.escrowStatus === 'HELD_IN_ESCROW' ||
        b.escrowStatus === 'WORK_IN_PROGRESS' ||
        b.escrowStatus === 'PENDING_INSPECTION'
      );
    if (filter === 'DISPUTED') return b.escrowStatus === 'IN_DISPUTE';
    if (filter === 'COMPLETED')
      return (
        b.escrowStatus === 'RELEASED_TO_PROVIDER' ||
        b.escrowStatus === 'REFUNDED_TO_CUSTOMER' ||
        b.escrowStatus === 'SPLIT_SETTLED'
      );
    return true;
  });

  const getStatusBadge = (status: EscrowStatus) => {
    switch (status) {
      case 'AWAITING_PAYMENT':
        return (
          <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
            Awaiting Escrow Funding
          </span>
        );
      case 'HELD_IN_ESCROW':
        return (
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
            <Lock className="w-3 h-3 text-emerald-600" />
            Held in Paystack Escrow
          </span>
        );
      case 'WORK_IN_PROGRESS':
        return (
          <span className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded flex items-center gap-1">
            <Clock className="w-3 h-3 text-sky-600" />
            Work in Progress
          </span>
        );
      case 'PENDING_INSPECTION':
        return (
          <span className="text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded flex items-center gap-1">
            <Eye className="w-3 h-3 text-purple-600" />
            Ready for Customer Sign-Off
          </span>
        );
      case 'RELEASED_TO_PROVIDER':
        return (
          <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-700" />
            Payment Released to Artisan
          </span>
        );
      case 'IN_DISPUTE':
        return (
          <span className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-red-600" />
            Escrow Frozen in Dispute
          </span>
        );
      case 'REFUNDED_TO_CUSTOMER':
        return (
          <span className="text-xs font-semibold text-stone-700 bg-stone-100 border border-stone-300 px-2 py-0.5 rounded">
            Refunded to Customer
          </span>
        );
      case 'SPLIT_SETTLED':
        return (
          <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
            Split Settlement Concluded
          </span>
        );
    }
  };

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-1">
            <span>Amana Trust Protocol</span>
            <span aria-hidden="true">&middot;</span>
            <span>Paystack Protected</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 font-display">
            Escrow Vault &amp; Active Contracts
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-xl">
            Funds remain locked in Paystack Escrow. Neither party can unilaterally touch the funds until work is verified or mediated.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg text-xs font-semibold self-start">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'ALL' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            onClick={() => setFilter('ACTIVE')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'ACTIVE' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            In Escrow (
            {
              bookings.filter(
                (b) =>
                  b.escrowStatus === 'HELD_IN_ESCROW' ||
                  b.escrowStatus === 'WORK_IN_PROGRESS' ||
                  b.escrowStatus === 'PENDING_INSPECTION'
              ).length
            }
            )
          </button>
          <button
            onClick={() => setFilter('DISPUTED')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'DISPUTED' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Disputes ({bookings.filter((b) => b.escrowStatus === 'IN_DISPUTE').length})
          </button>
          <button
            onClick={() => setFilter('COMPLETED')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'COMPLETED' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-6">
        {filteredBookings.map((job) => (
          <div
            key={job.id}
            className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:border-stone-300 transition-all"
          >
            {/* Top Bar of Card */}
            <div className="p-4 sm:p-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-50/60">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-stone-500 font-mono">
                  <span className="font-bold text-stone-900">{job.bookingRef}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{job.location}, {job.city}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 font-display">
                  {job.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                {getStatusBadge(job.escrowStatus)}
                <div className="text-right">
                  <div className="text-[11px] text-stone-500 font-medium">Escrow Value</div>
                  <div className="text-base font-extrabold text-stone-900 font-mono tabular-nums">
                    ₦{job.totalAmountNaira.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Section: Parties & Updates */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Parties Details */}
              <div className="lg:col-span-4 space-y-4 text-xs border-b lg:border-b-0 lg:border-r border-stone-100 pb-4 lg:pb-0 lg:pr-6">
                <div>
                  <div className="text-[11px] text-stone-400 uppercase font-semibold">Artisan Assigned</div>
                  <div className="flex items-center gap-2 mt-1">
                    <img
                      src={job.artisanAvatar}
                      alt={job.artisanName}
                      className="w-9 h-9 rounded-lg object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-bold text-stone-900">{job.artisanName}</div>
                      <div className="text-stone-500">{job.artisanTrade}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-stone-400 uppercase font-semibold">Customer / Client</div>
                  <div className="font-bold text-stone-900 mt-0.5">{job.customerName}</div>
                  <div className="text-stone-500 font-mono">{job.customerPhone}</div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1 font-mono text-[11px]">
                  <div className="text-stone-500 flex justify-between">
                    <span>Labor Budget:</span>
                    <span>₦{job.budgetNaira.toLocaleString()}</span>
                  </div>
                  <div className="text-stone-500 flex justify-between">
                    <span>5% Escrow Fee:</span>
                    <span>₦{job.platformFeeNaira.toLocaleString()}</span>
                  </div>
                  {job.paystackReference && (
                    <div className="text-emerald-700 font-semibold pt-1 border-t border-stone-200 flex justify-between">
                      <span>Paystack Ref:</span>
                      <span className="truncate max-w-[130px]">{job.paystackReference}</span>
                    </div>
                  )}
                  {job.referredByConnectorCode && (
                    <div className="text-stone-400 text-[10px] pt-1 border-t border-stone-200">
                      Affiliate Recruiter: {job.referredByConnectorCode}
                    </div>
                  )}
                </div>
              </div>

              {/* Timeline & Milestone Updates */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                    Escrow Audit Trail &amp; Milestones
                  </h4>
                  <span className="text-[11px] text-stone-500 font-mono">
                    {job.updates.length} records
                  </span>
                </div>

                <div className="space-y-3">
                  {job.updates.map((update) => (
                    <div
                      key={update.id}
                      className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between text-stone-500">
                        <span className="font-semibold text-stone-900">{update.authorName}</span>
                        <span className="font-mono text-[10px]">{update.timestamp}</span>
                      </div>
                      <p className="text-stone-700 leading-relaxed">{update.text}</p>
                      {update.imageUrl && (
                        <div className="mt-2 rounded-lg overflow-hidden border border-stone-200 w-48 h-32">
                          <img
                            src={update.imageUrl}
                            alt="Milestone proof"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Contextual Action Bar for this Job */}
                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-end gap-3">
                  {/* If Awaiting Payment */}
                  {job.escrowStatus === 'AWAITING_PAYMENT' && (
                    <button
                      onClick={() =>
                        openPaystackCheckout(
                          job.id,
                          job.totalAmountNaira,
                          `Fund Escrow: ${job.title}`
                        )
                      }
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Fund ₦{job.totalAmountNaira.toLocaleString()} via Paystack</span>
                    </button>
                  )}

                  {/* If Held in Escrow -> Artisan can begin */}
                  {job.escrowStatus === 'HELD_IN_ESCROW' && (
                    <button
                      onClick={() => startJobWork(job.id)}
                      className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>Commence Work On-Site</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {/* If Work in Progress -> Artisan can submit for inspection */}
                  {job.escrowStatus === 'WORK_IN_PROGRESS' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          requestJobInspection(
                            job.id,
                            'All installations finished, safety tested, and ready for inspection.',
                            job.artisanAvatar
                          )
                        }
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                      >
                        <FileCheck className="w-3.5 h-3.5" />
                        <span>Submit for Customer Inspection</span>
                      </button>
                    </div>
                  )}

                  {/* If Pending Inspection -> Customer can Release OR Dispute */}
                  {job.escrowStatus === 'PENDING_INSPECTION' && (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onOpenDispute(job.id)}
                        className="px-4 py-2 bg-white hover:bg-red-50 text-red-700 border border-red-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Raise Dispute</span>
                      </button>

                      <button
                        onClick={() => releaseEscrow(job.id)}
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Release ₦{job.budgetNaira.toLocaleString()} to Artisan</span>
                      </button>
                    </div>
                  )}

                  {/* If Disputed -> Enter Dispute Room */}
                  {job.escrowStatus === 'IN_DISPUTE' && (
                    <button
                      onClick={() => onOpenDisputeRoom(job.id)}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Open Dispute Mediation Room</span>
                    </button>
                  )}

                  {/* If Released */}
                  {job.escrowStatus === 'RELEASED_TO_PROVIDER' && (
                    <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Disbursed via Paystack Transfer &middot; Job Completed</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
