/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArtisanDirectory } from './components/ArtisanDirectory';
import { ArtisanDetailModal } from './components/ArtisanDetailModal';
import { EscrowTracker } from './components/EscrowTracker';
import { DisputeModal } from './components/DisputeModal';
import { DisputeRoom } from './components/DisputeRoom';
import { ReferralHub } from './components/ReferralHub';
import { ProviderOnboarding } from './components/ProviderOnboarding';
import { PaystackModal } from './components/PaystackModal';
import { CustomJobModal } from './components/CustomJobModal';
import { Footer } from './components/Footer';
import { CheckCircle2, ShieldCheck, Lock, Users, Sparkles } from 'lucide-react';

function MarketplaceApp() {
  const {
    role,
    artisans,
    selectedArtisan,
    setSelectedArtisan,
    createBooking,
    openPaystackCheckout,
    toastMessage,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'directory' | 'escrow' | 'disputes' | 'referrals' | 'onboard'>('directory');
  const [activeDisputeBookingId, setActiveDisputeBookingId] = useState<string | null>(null);
  const [showCustomJobModal, setShowCustomJobModal] = useState(false);
  const [disputeRoomJobId, setDisputeRoomJobId] = useState<string | null>(null);

  const handleBookingProceed = (bookingData: {
    title: string;
    description: string;
    location: string;
    city: any;
    budget: number;
    useReferralDiscount: boolean;
  }) => {
    if (!selectedArtisan) return;

    const newBooking = createBooking(
      selectedArtisan,
      bookingData.title,
      bookingData.description,
      bookingData.location,
      bookingData.city,
      bookingData.budget,
      bookingData.useReferralDiscount
    );

    setSelectedArtisan(null);
    setActiveTab('escrow');

    // Automatically prompt Paystack Escrow checkout
    openPaystackCheckout(
      newBooking.id,
      newBooking.totalAmountNaira,
      `Escrow Deposit: ${newBooking.title}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-emerald-600 selection:text-white">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-stone-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-stone-700 flex items-center gap-3 animate-in slide-in-from-top-4 duration-200 max-w-md text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Bar Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Role Context Bar Notice */}
      <div className="bg-stone-950 text-stone-300 py-1.5 px-4 text-center text-xs font-mono border-b border-stone-800 flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>
          Viewing as <strong className="text-white uppercase">{role}</strong>. (Use top-right switcher to test Artisan, Connector / Affiliate, or Mediator perspectives).
        </span>
      </div>

      {/* Main Content Areas */}
      <main className="flex-1">
        {activeTab === 'directory' && (
          <div>
            <HeroSection
              onFindArtisans={() => {
                const element = document.getElementById('artisan-directory');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              onViewEscrow={() => setActiveTab('escrow')}
            />
            <div id="artisan-directory">
              <ArtisanDirectory
                onSelectArtisan={(artisan) => setSelectedArtisan(artisan)}
                onPostJobDirect={() => setShowCustomJobModal(true)}
              />
            </div>
          </div>
        )}

        {activeTab === 'escrow' && (
          <EscrowTracker
            onOpenDispute={(bookingId) => setActiveDisputeBookingId(bookingId)}
            onOpenDisputeRoom={(bookingId) => {
              setDisputeRoomJobId(bookingId);
              setActiveTab('disputes');
            }}
          />
        )}

        {activeTab === 'disputes' && (
          <DisputeRoom initialJobId={disputeRoomJobId} />
        )}

        {activeTab === 'referrals' && <ReferralHub />}

        {activeTab === 'onboard' && (
          <ProviderOnboarding onComplete={() => setActiveTab('directory')} />
        )}
      </main>

      {/* Global Modals */}
      {selectedArtisan && (
        <ArtisanDetailModal
          artisan={selectedArtisan}
          onClose={() => setSelectedArtisan(null)}
          onProceedToBooking={handleBookingProceed}
        />
      )}

      {activeDisputeBookingId && (
        <DisputeModal
          bookingId={activeDisputeBookingId}
          onClose={() => setActiveDisputeBookingId(null)}
        />
      )}

      {showCustomJobModal && (
        <CustomJobModal
          onClose={() => setShowCustomJobModal(false)}
          onSuccess={(bookingId, amount) => {
            setActiveTab('escrow');
            openPaystackCheckout(bookingId, amount, 'Escrow Deposit: Custom Job Booking');
          }}
        />
      )}

      {/* Paystack Checkout Modal */}
      <PaystackModal />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MarketplaceApp />
    </AppProvider>
  );
}
