import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, AlertCircle, ShieldAlert, Upload, CheckCircle } from 'lucide-react';
import { IMAGES } from '../mockData';

interface DisputeModalProps {
  bookingId: string;
  onClose: () => void;
}

export const DisputeModal: React.FC<DisputeModalProps> = ({ bookingId, onClose }) => {
  const { bookings, raiseDispute } = useApp();
  const job = bookings.find((b) => b.id === bookingId);

  const [reason, setReason] = useState('Substandard Workmanship & Material Flaws');
  const [details, setDetails] = useState('');
  const [includeImageProof, setIncludeImageProof] = useState(true);

  if (!job) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details) return;

    raiseDispute(
      job.id,
      reason,
      details,
      includeImageProof ? [IMAGES.woodworker] : []
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200">
        <div className="bg-red-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-sm font-bold font-display">
              Escrow Protection: Open Dispute
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 bg-red-50 border-b border-red-100 text-xs text-red-900 space-y-1">
          <div className="font-bold">Escrow Freeze Active</div>
          <p>
            Submitting this dispute immediately locks the ₦{job.totalAmountNaira.toLocaleString()} escrow funds.
            Neither party can withdraw until an Amana certified mediator arbitrates.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Dispute Category
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 focus:ring-2 focus:ring-red-500"
            >
              <option>Substandard Workmanship &amp; Material Flaws</option>
              <option>Unfinished / Abandoned Job Site</option>
              <option>Damage to Residential Property</option>
              <option>Unjustified Demand for Extra Unquoted Cash</option>
              <option>Wrong Specs / Materials Different from Agreement</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Describe What Went Wrong
            </label>
            <textarea
              required
              rows={4}
              placeholder="Provide clear details on what failed inspection, what the artisan said, and specific flaws..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 focus:ring-2 focus:ring-red-500 focus:outline-none"
            ></textarea>
          </div>

          {/* Photo Evidence Simulation */}
          <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-stone-700">Attach Inspection Photos</span>
              <label className="flex items-center gap-1.5 cursor-pointer text-stone-600">
                <input
                  type="checkbox"
                  checked={includeImageProof}
                  onChange={(e) => setIncludeImageProof(e.target.checked)}
                  className="rounded text-red-600 focus:ring-red-500"
                />
                <span className="text-[11px]">Include on-site photo evidence</span>
              </label>
            </div>
            {includeImageProof && (
              <div className="flex items-center gap-3 pt-1">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-stone-300">
                  <img
                    src={IMAGES.woodworker}
                    alt="Evidence preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-[11px] text-stone-500">
                  <span>Photo: flaw_defect_evidence.jpg</span>
                  <div className="text-emerald-700 font-medium">Timestamp verified &middot; Ready for mediator</div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Submit Dispute &amp; Lock Escrow</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
