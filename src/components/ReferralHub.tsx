import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { NIGERIAN_BANKS } from '../mockData';
import {
  Users,
  Copy,
  Check,
  Award,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  ShieldCheck,
  Share2,
  ExternalLink,
  ChevronRight,
  Gift,
  Building2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export const ReferralHub: React.FC = () => {
  const {
    affiliateProfile,
    customerReferral,
    withdrawAffiliateBalance,
    recordAffiliateClick,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'affiliate' | 'customer'>('affiliate');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Paystack Withdrawal Modal State
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<number>(affiliateProfile.availableBalanceNaira);
  const [selectedBankCode, setSelectedBankCode] = useState('058');
  const [accountNumber, setAccountNumber] = useState('0129483321');
  const [accountName, setAccountName] = useState('SYLVESTER UMEH ENTERPRISES');
  const [isVerifyingAccount, setIsVerifyingAccount] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState<string | null>(null);

  const affiliateLink = `https://amana.ng/join-artisan?ref=${affiliateProfile.code}`;

  const copyToClipboard = (text: string, type: 'code' | 'link') => {
    navigator.clipboard?.writeText(text);
    if (type === 'code') {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
    showToast('Copied to clipboard!');
  };

  const handleSimulateClick = () => {
    recordAffiliateClick();
    showToast('Recruitment link click recorded! Attribution cookie active.');
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawAmount <= 0 || withdrawAmount > affiliateProfile.availableBalanceNaira) return;

    const bank = NIGERIAN_BANKS.find((b) => b.code === selectedBankCode);
    const result = withdrawAffiliateBalance(
      {
        bankCode: selectedBankCode,
        bankName: bank?.name || 'Guaranty Trust Bank',
        accountNumber,
        accountName,
      },
      withdrawAmount
    );

    if (result.success) {
      setWithdrawSuccess(result.ref);
      setTimeout(() => {
        setWithdrawSuccess(null);
        setShowWithdrawModal(false);
      }, 2000);
    }
  };

  // Tier calculations
  const currentArtisans = affiliateProfile.activeArtisansCount;
  const nextTierTarget = affiliateProfile.tier === 'Bronze' ? 5 : affiliateProfile.tier === 'Silver' ? 15 : 25;
  const progressPercent = Math.min(100, Math.round((currentArtisans / nextTierTarget) * 100));

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-1">
            <span>Viral Supply &amp; Demand Engine</span>
            <span aria-hidden="true">&middot;</span>
            <span>Paystack Transfer Payouts</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 font-display">
            Two-Sided Referral &amp; Connector Network
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl">
            In Nigeria, trade association heads, hardware dealers, and satisfied clients are the greatest recruitment force. Recruit artisans and earn a recurring percentage of their jobs.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-xl border border-stone-200 text-xs font-semibold self-start">
          <button
            onClick={() => setActiveTab('affiliate')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'affiliate'
                ? 'bg-stone-900 text-white shadow-xs font-bold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Artisan Recruitment Affiliates (Bigger Lever)</span>
          </button>
          <button
            onClick={() => setActiveTab('customer')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'customer'
                ? 'bg-stone-900 text-white shadow-xs font-bold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Customer Referrals (₦1,000 Off)</span>
          </button>
        </div>
      </div>

      {activeTab === 'affiliate' ? (
        <div className="space-y-8">
          {/* Connector Profile & Tiering Hero Card */}
          <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 border border-stone-800 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Profile Details & Tier */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider font-mono ${
                    affiliateProfile.tier === 'Gold'
                      ? 'bg-amber-400 text-stone-950'
                      : affiliateProfile.tier === 'Silver'
                      ? 'bg-slate-200 text-stone-900'
                      : 'bg-amber-800 text-white'
                  }`}>
                    {affiliateProfile.tier} Connector Tier ({affiliateProfile.commissionRatePercent}% Comm.)
                  </span>
                  <span className="text-xs text-stone-400">
                    &middot; Alaba Trade Association Leader
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-display text-white">
                  {affiliateProfile.name}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed max-w-xl">
                  {affiliateProfile.roleDescription}. You earn {affiliateProfile.commissionRatePercent}% of Amana's escrow fee on all jobs your recruited artisans complete for their first 3 active months.
                </p>

                {/* Tier Progress Bar */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs text-stone-400">
                    <span>
                      Active Recruited Artisans: <strong className="text-white">{currentArtisans}</strong>
                    </span>
                    <span>
                      Next: <strong className="text-amber-400">Gold Tier (15 artisans &middot; 15% Comm.)</strong>
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-800 rounded-full overflow-hidden border border-stone-700">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Wallet & Instant Paystack Payout */}
              <div className="lg:col-span-5 bg-stone-800/80 border border-stone-700/80 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                    <Wallet className="w-4 h-4 text-emerald-400" />
                    <span>Affiliate Wallet</span>
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono">Instant Paystack Transfers</span>
                </div>

                <div>
                  <div className="text-[11px] text-stone-400">Available to Withdraw</div>
                  <div className="text-3xl font-black font-mono text-emerald-400 tabular-nums">
                    ₦{affiliateProfile.availableBalanceNaira.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-stone-400 mt-1 font-mono">
                    + ₦{affiliateProfile.pendingBalanceNaira.toLocaleString()} pending escrow completion
                  </div>
                </div>

                <button
                  onClick={() => setShowWithdrawModal(true)}
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Withdraw to Nigerian Bank Account</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Recruiter Link & Share */}
            <div className="mt-6 pt-6 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-stone-950 p-2 rounded-xl border border-stone-800">
                <span className="text-xs text-stone-400 font-mono px-2 truncate flex-1">
                  {affiliateLink}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => copyToClipboard(affiliateLink, 'link')}
                    className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
                  </button>
                  <button
                    onClick={() => copyToClipboard(affiliateProfile.code, 'code')}
                    className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer font-mono"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Award className="w-3.5 h-3.5 text-amber-400" />}
                    <span>{copiedCode ? 'Copied' : affiliateProfile.code}</span>
                  </button>
                </div>
              </div>

              <div className="sm:col-span-4 flex items-center justify-end gap-2">
                <button
                  onClick={handleSimulateClick}
                  className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white text-xs font-semibold rounded-lg border border-stone-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Simulate someone clicking your recruitment link"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Test Link Attribution Click</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-xs">
              <div className="text-xs text-stone-500 font-medium">Link Clicks</div>
              <div className="text-2xl font-black text-stone-900 font-mono mt-1 tabular-nums">
                {affiliateProfile.clicksCount}
              </div>
              <div className="text-[11px] text-stone-400 mt-1">Unique prospects tracked</div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-xs">
              <div className="text-xs text-stone-500 font-medium">Artisan Signups</div>
              <div className="text-2xl font-black text-stone-900 font-mono mt-1 tabular-nums">
                {affiliateProfile.signupsCount}
              </div>
              <div className="text-[11px] text-stone-400 mt-1">Attributed with code</div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-xs">
              <div className="text-xs text-stone-500 font-medium">Active Transacting</div>
              <div className="text-2xl font-black text-stone-900 font-mono mt-1 tabular-nums">
                {affiliateProfile.activeArtisansCount}
              </div>
              <div className="text-[11px] text-emerald-700 font-medium mt-1">Completed &ge;1 escrow job</div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-xs">
              <div className="text-xs text-stone-500 font-medium">Total Escrow Volume Generated</div>
              <div className="text-2xl font-black text-stone-900 font-mono mt-1 tabular-nums">
                ₦{(affiliateProfile.totalVolumeNaira / 1000000).toFixed(2)}M
              </div>
              <div className="text-[11px] text-emerald-700 font-medium mt-1">
                ₦{affiliateProfile.totalEarningsNaira.toLocaleString()} total earned
              </div>
            </div>
          </div>

          {/* Attributed Artisans Roster & Earnings Table */}
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="p-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-stone-900 font-display">
                  Recruited Artisan Portfolio &amp; Escrow Royalties
                </h3>
                <p className="text-xs text-stone-500">
                  Commissions trigger when the artisan successfully finishes a job and customer releases escrow.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-stone-500">
                {affiliateProfile.attributedArtisans.length} Artisans Under Contract
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-500 border-b border-stone-100 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">Artisan Name</th>
                    <th className="py-3 px-4">Trade</th>
                    <th className="py-3 px-4">Joined</th>
                    <th className="py-3 px-4 text-center">Jobs in Escrow</th>
                    <th className="py-3 px-4 text-right">Gross Volume</th>
                    <th className="py-3 px-4 text-right">Commission ({affiliateProfile.commissionRatePercent}%)</th>
                    <th className="py-3 px-4 text-center">Window Remaining</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-mono text-stone-700">
                  {affiliateProfile.attributedArtisans.map((art) => (
                    <tr key={art.artisanId} className="hover:bg-stone-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-sans font-bold text-stone-900">
                        {art.artisanName}
                      </td>
                      <td className="py-3.5 px-4 font-sans text-stone-600">
                        {art.trade}
                      </td>
                      <td className="py-3.5 px-4 text-stone-400">
                        {art.signupDate}
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-stone-800">
                        {art.completedEscrowJobs}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums">
                        ₦{art.grossVolumeNaira.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-emerald-700 tabular-nums">
                        +₦{art.commissionEarnedNaira.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-center font-sans">
                        <span className="text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                          {art.commissionMonthsRemaining} months
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Paystack Payout History */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Paystack Bank Transfer Receipts
            </h4>
            <div className="space-y-2">
              {affiliateProfile.payoutHistory.map((p) => (
                <div
                  key={p.id}
                  className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between text-xs font-mono"
                >
                  <div>
                    <div className="font-sans font-bold text-stone-900">
                      ₦{p.amountNaira.toLocaleString()} Transfer to {p.bankName}
                    </div>
                    <div className="text-[11px] text-stone-400">
                      Acct: {p.accountNumber} &middot; Ref: {p.paystackTransferRef} &middot; {p.date}
                    </div>
                  </div>
                  <span className="text-[11px] font-sans font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    Paystack Success
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Customer Referral Tab */
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-emerald-900 text-emerald-50 rounded-2xl p-8 border border-emerald-800 text-center space-y-4 shadow-lg">
            <div className="w-12 h-12 bg-emerald-500 text-stone-950 rounded-full flex items-center justify-center mx-auto">
              <Gift className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold font-display text-white">
              Give ₦1,000, Get ₦1,000 off Escrow Fees
            </h3>
            <p className="text-sm text-emerald-200 max-w-md mx-auto leading-relaxed">
              Share your invite link with friends in Lagos, Abuja, or PH. They get ₦1,000 off their first artisan booking, and you receive ₦1,000 in your Amana Escrow wallet when their job wraps up.
            </p>

            {/* Referral Code Box */}
            <div className="bg-emerald-950 p-3 rounded-xl border border-emerald-800 max-w-md mx-auto flex items-center justify-between font-mono">
              <span className="font-bold text-lg text-white px-2 tracking-wider">
                {customerReferral.code}
              </span>
              <button
                onClick={() => copyToClipboard(customerReferral.inviteLink, 'link')}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy Invite Link'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-white rounded-xl border border-stone-200">
              <div className="text-xs text-stone-500">Friends Invited</div>
              <div className="text-2xl font-black text-stone-900 font-mono mt-1 tabular-nums">
                {customerReferral.friendsInvitedCount}
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-stone-200">
              <div className="text-xs text-stone-500">Credits Earned</div>
              <div className="text-2xl font-black text-emerald-700 font-mono mt-1 tabular-nums">
                ₦{customerReferral.creditsEarnedNaira.toLocaleString()}
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-stone-200">
              <div className="text-xs text-stone-500">Discounts Redeemed</div>
              <div className="text-2xl font-black text-stone-900 font-mono mt-1 tabular-nums">
                {customerReferral.completedBookingsDiscounted}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Paystack Bank Withdrawal Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200">
            <div className="bg-stone-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold font-display">
                  Paystack Transfer to Nigerian Bank
                </h3>
              </div>
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="w-7 h-7 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                &times;
              </button>
            </div>

            {withdrawSuccess ? (
              <div className="p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-stone-900 font-display">
                  Paystack Transfer Dispatched!
                </h4>
                <p className="text-xs text-stone-500">
                  Reference: <span className="font-mono font-bold text-stone-800">{withdrawSuccess}</span>.
                  Funds have been sent to your {accountNumber} account via NIBSS.
                </p>
              </div>
            ) : (
              <form onSubmit={handleWithdrawSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Select Nigerian Bank
                  </label>
                  <select
                    value={selectedBankCode}
                    onChange={(e) => setSelectedBankCode(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg text-stone-900 font-medium"
                  >
                    {NIGERIAN_BANKS.map((b) => (
                      <option key={b.code} value={b.code}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    10-Digit NUBAN Account Number
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-white border border-stone-300 rounded-lg text-stone-900"
                  />
                  <div className="text-[11px] text-emerald-700 font-mono mt-1">
                    Verified Account: {accountName}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-stone-700 mb-1">
                    <span>Withdrawal Amount (₦ NGN)</span>
                    <span className="text-stone-400 font-mono">
                      Max: ₦{affiliateProfile.availableBalanceNaira.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="number"
                    min={1000}
                    max={affiliateProfile.availableBalanceNaira}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-stone-300 rounded-lg text-stone-900 tabular-nums"
                  />
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-500">
                  Zero transfer fee for Amana Silver &amp; Gold connectors. Automated monthly threshold or on-demand transfer.
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWithdrawModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>Authorize Paystack Transfer</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
