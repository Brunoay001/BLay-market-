import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, UserCheck, Users, Scale, ArrowRight } from 'lucide-react';
import { Role } from '../types';

interface NavbarProps {
  activeTab: 'directory' | 'escrow' | 'disputes' | 'referrals' | 'onboard';
  setActiveTab: (tab: 'directory' | 'escrow' | 'disputes' | 'referrals' | 'onboard') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const { role, setRole, bookings } = useApp();

  const activeEscrowCount = bookings.filter(
    (b) => b.escrowStatus === 'HELD_IN_ESCROW' || b.escrowStatus === 'WORK_IN_PROGRESS' || b.escrowStatus === 'PENDING_INSPECTION'
  ).length;

  const disputeCount = bookings.filter((b) => b.escrowStatus === 'IN_DISPUTE').length;

  const roles: { key: Role; label: string; icon: React.ReactNode }[] = [
    { key: 'customer', label: 'Customer', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { key: 'provider', label: 'Artisan', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { key: 'affiliate', label: 'Connector / Affiliate', icon: <Users className="w-3.5 h-3.5" /> },
    { key: 'admin', label: 'Mediator', icon: <Scale className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveTab('directory')}
            className="text-2xl font-black tracking-tight text-white font-display hover:opacity-95 transition-opacity flex items-center gap-2 cursor-pointer"
          >
            <span className="w-7 h-7 bg-emerald-500 rounded-sm flex items-center justify-center text-stone-950 font-black text-base">
              A
            </span>
            <span>Amana</span>
          </button>
          <div className="hidden lg:flex items-center gap-2 text-xs text-stone-400 border-l border-stone-800 pl-4">
            <span>Verified Artisans</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400 font-medium">Paystack Escrow Protected</span>
          </div>
        </div>

        {/* Zone 2: Clean nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-300">
          <button
            onClick={() => setActiveTab('directory')}
            className={`transition-colors cursor-pointer ${
              activeTab === 'directory' ? 'text-white font-semibold' : 'hover:text-white text-stone-300'
            }`}
          >
            Find Artisans
          </button>
          <button
            onClick={() => setActiveTab('escrow')}
            className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'escrow' ? 'text-white font-semibold' : 'hover:text-white text-stone-300'
            }`}
          >
            <span>Escrow Vault</span>
            {activeEscrowCount > 0 && (
              <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-700/50 px-1.5 py-0.2 rounded-full tabular-nums">
                {activeEscrowCount} active
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('disputes')}
            className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'disputes' ? 'text-white font-semibold' : 'hover:text-white text-stone-300'
            }`}
          >
            <span>Dispute Room</span>
            {disputeCount > 0 && (
              <span className="text-[10px] font-mono font-bold bg-amber-950 text-amber-300 border border-amber-700/50 px-1.5 py-0.2 rounded-full tabular-nums">
                {disputeCount} open
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('referrals')}
            className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'referrals' ? 'text-white font-semibold' : 'hover:text-white text-stone-300'
            }`}
          >
            <span>Referral & Affiliates</span>
            <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold">
              Earn %
            </span>
          </button>
        </nav>

        {/* Zone 3: Role Switcher & Action CTA */}
        <div className="flex items-center gap-3">
          {/* Switch Demo Role */}
          <div className="flex items-center p-0.5 bg-stone-800/90 rounded-lg border border-stone-700">
            {roles.map((r) => (
              <button
                key={r.key}
                onClick={() => {
                  setRole(r.key);
                  if (r.key === 'affiliate') setActiveTab('referrals');
                  if (r.key === 'admin') setActiveTab('disputes');
                  if (r.key === 'provider') setActiveTab('escrow');
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                  role === r.key
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
                title={`Switch view to ${r.label}`}
              >
                {r.icon}
                <span className="hidden sm:inline">{r.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('onboard')}
            className="px-3.5 py-1.5 text-xs font-semibold text-stone-900 bg-white hover:bg-stone-100 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer shadow-sm"
          >
            <span>Verify as Artisan</span>
            <ArrowRight className="w-3 h-3 text-stone-700" />
          </button>
        </div>
      </div>
    </header>
  );
};
