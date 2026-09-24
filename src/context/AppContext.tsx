import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Role,
  Artisan,
  BookingJob,
  ConnectorAffiliateProfile,
  CustomerReferralProfile,
  CommunityVouch,
  EscrowStatus,
  BankAccount,
} from '../types';
import {
  INITIAL_ARTISANS,
  INITIAL_BOOKINGS,
  INITIAL_AFFILIATE_PROFILE,
} from '../mockData';

interface PaystackModalConfig {
  isOpen: boolean;
  bookingId?: string;
  amountNaira: number;
  customerEmail: string;
  customerName: string;
  title: string;
  onSuccess: (reference: string, paymentMethod: string) => void;
}

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  artisans: Artisan[];
  bookings: BookingJob[];
  affiliateProfile: ConnectorAffiliateProfile;
  customerReferral: CustomerReferralProfile;
  selectedArtisan: Artisan | null;
  setSelectedArtisan: (artisan: Artisan | null) => void;
  paystackModal: PaystackModalConfig;
  openPaystackCheckout: (
    bookingId: string,
    amountNaira: number,
    title: string,
    onSuccess?: (reference: string, paymentMethod: string) => void
  ) => void;
  closePaystackModal: () => void;
  createBooking: (
    artisan: Artisan,
    title: string,
    description: string,
    location: string,
    city: any,
    budgetNaira: number,
    useReferralDiscount?: boolean
  ) => BookingJob;
  fundEscrow: (bookingId: string, ref: string, method: string) => void;
  startJobWork: (bookingId: string) => void;
  requestJobInspection: (bookingId: string, note?: string, imageUrl?: string) => void;
  releaseEscrow: (bookingId: string) => void;
  raiseDispute: (bookingId: string, reason: string, details: string, images?: string[]) => void;
  resolveDispute: (
    bookingId: string,
    settlementType: 'FULL_REFUND' | 'FULL_PAYOUT' | 'PARTIAL_SPLIT',
    customerAmount: number,
    providerAmount: number,
    mediatorNote: string
  ) => void;
  addCommunityVouch: (
    artisanId: string,
    voucherName: string,
    voucherRole: string,
    relationship: string,
    comment: string
  ) => void;
  registerArtisan: (
    name: string,
    phone: string,
    trade: any,
    city: any,
    area: string,
    about: string,
    baseRate: number,
    nin: string,
    tradeTestCert: string,
    connectorCode?: string
  ) => Artisan;
  withdrawAffiliateBalance: (bank: BankAccount, amount: number) => { success: boolean; ref: string };
  recordAffiliateClick: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('customer');

  const [artisans, setArtisans] = useState<Artisan[]>(() => {
    const saved = localStorage.getItem('amana_artisans');
    return saved ? JSON.parse(saved) : INITIAL_ARTISANS;
  });

  const [bookings, setBookings] = useState<BookingJob[]>(() => {
    const saved = localStorage.getItem('amana_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [affiliateProfile, setAffiliateProfile] = useState<ConnectorAffiliateProfile>(() => {
    const saved = localStorage.getItem('amana_affiliate_profile');
    return saved ? JSON.parse(saved) : INITIAL_AFFILIATE_PROFILE;
  });

  const [customerReferral, setCustomerReferral] = useState<CustomerReferralProfile>(() => {
    const saved = localStorage.getItem('amana_customer_ref');
    return (
      saved
        ? JSON.parse(saved)
        : {
            code: 'CHUKWUDI-AMANA',
            inviteLink: 'https://amana.ng/ref/CHUKWUDI-AMANA',
            creditsEarnedNaira: 2000,
            friendsInvitedCount: 4,
            completedBookingsDiscounted: 2,
          }
    );
  });

  const [selectedArtisan, setSelectedArtisan] = useState<Artisan | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [paystackModal, setPaystackModal] = useState<PaystackModalConfig>({
    isOpen: false,
    amountNaira: 0,
    customerEmail: 'kelechi.nwosu@gmail.com',
    customerName: 'Dr. Kelechi Nwosu',
    title: '',
    onSuccess: () => {},
  });

  useEffect(() => {
    localStorage.setItem('amana_artisans', JSON.stringify(artisans));
  }, [artisans]);

  useEffect(() => {
    localStorage.setItem('amana_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('amana_affiliate_profile', JSON.stringify(affiliateProfile));
  }, [affiliateProfile]);

  useEffect(() => {
    localStorage.setItem('amana_customer_ref', JSON.stringify(customerReferral));
  }, [customerReferral]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const openPaystackCheckout = (
    bookingId: string,
    amountNaira: number,
    title: string,
    onSuccess?: (reference: string, paymentMethod: string) => void
  ) => {
    setPaystackModal({
      isOpen: true,
      bookingId,
      amountNaira,
      customerEmail: 'adejobrunojacob@gmail.com',
      customerName: 'Adejo Bruno Jacob',
      title,
      onSuccess: (ref, method) => {
        if (onSuccess) {
          onSuccess(ref, method);
        } else if (bookingId) {
          fundEscrow(bookingId, ref, method);
        }
        closePaystackModal();
      },
    });
  };

  const closePaystackModal = () => {
    setPaystackModal((prev) => ({ ...prev, isOpen: false }));
  };

  const createBooking = (
    artisan: Artisan,
    title: string,
    description: string,
    location: string,
    city: any,
    budgetNaira: number,
    useReferralDiscount?: boolean
  ): BookingJob => {
    const feeRate = 0.05; // 5% platform escrow fee
    let platformFee = Math.round(budgetNaira * feeRate);
    let finalBudget = budgetNaira;

    if (useReferralDiscount && customerReferral.creditsEarnedNaira >= 1000) {
      finalBudget = Math.max(1000, budgetNaira - 1000);
      setCustomerReferral((prev) => ({
        ...prev,
        creditsEarnedNaira: prev.creditsEarnedNaira - 1000,
        completedBookingsDiscounted: prev.completedBookingsDiscounted + 1,
      }));
      showToast('₦1,000 customer referral credit applied to this booking!');
    }

    const total = finalBudget + platformFee;
    const newRef = `AMN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: BookingJob = {
      id: `booking-${Date.now()}`,
      bookingRef: newRef,
      artisanId: artisan.id,
      artisanName: artisan.name,
      artisanTrade: artisan.trade,
      artisanAvatar: artisan.avatar,
      customerId: 'current-user-id',
      customerName: 'Adejo Bruno Jacob',
      customerPhone: '+234 802 884 1109',
      title,
      description,
      location,
      city,
      budgetNaira: finalBudget,
      platformFeeNaira: platformFee,
      totalAmountNaira: total,
      escrowStatus: 'AWAITING_PAYMENT',
      createdAt: new Date().toISOString(),
      referredByConnectorCode: artisan.referredByConnectorCode,
      connectorCommissionCredited: false,
      updates: [
        {
          id: `u-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          author: 'customer',
          authorName: 'Adejo Bruno Jacob',
          text: `Booking created for ₦${budgetNaira.toLocaleString()}. Ready for Paystack Escrow funding.`,
        },
      ],
    };

    setBookings((prev) => [newBooking, ...prev]);
    showToast(`Booking ${newRef} generated. Please fund escrow to mobilize artisan.`);
    return newBooking;
  };

  const fundEscrow = (bookingId: string, ref: string, method: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        return {
          ...b,
          escrowStatus: 'HELD_IN_ESCROW',
          paystackReference: ref,
          paymentMethod: method,
          updates: [
            ...b.updates,
            {
              id: `u-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'customer',
              authorName: b.customerName,
              text: `₦${b.totalAmountNaira.toLocaleString()} secured via Paystack Escrow (${ref}). Artisan notified to proceed.`,
            },
          ],
        };
      })
    );
    showToast('Funds secured in Amana Paystack Escrow. Artisan notified!');
  };

  const startJobWork = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        return {
          ...b,
          escrowStatus: 'WORK_IN_PROGRESS',
          workStartedAt: new Date().toISOString(),
          updates: [
            ...b.updates,
            {
              id: `u-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'provider',
              authorName: b.artisanName,
              text: 'Artisan has commenced work on site. Escrow remains strictly locked.',
            },
          ],
        };
      })
    );
    showToast('Work marked in progress. Milestone updates enabled.');
  };

  const requestJobInspection = (bookingId: string, note?: string, imageUrl?: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        return {
          ...b,
          escrowStatus: 'PENDING_INSPECTION',
          inspectionRequestedAt: new Date().toISOString(),
          updates: [
            ...b.updates,
            {
              id: `u-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'provider',
              authorName: b.artisanName,
              text:
                note ||
                'Work completed in full. Please inspect installation and authorize escrow payment release.',
              imageUrl,
            },
          ],
        };
      })
    );
    showToast('Job marked complete. Customer notified to inspect and release escrow.');
  };

  const releaseEscrow = (bookingId: string) => {
    let targetedBooking: BookingJob | undefined;

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        targetedBooking = b;
        return {
          ...b,
          escrowStatus: 'RELEASED_TO_PROVIDER',
          completedAt: new Date().toISOString(),
          connectorCommissionCredited: true,
          updates: [
            ...b.updates,
            {
              id: `u-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'customer',
              authorName: b.customerName,
              text: `Customer verified satisfaction. Escrow released! ₦${b.budgetNaira.toLocaleString()} paid out to ${b.artisanName}.`,
            },
          ],
        };
      })
    );

    // Update artisan stats
    if (targetedBooking) {
      const b = targetedBooking;
      setArtisans((prev) =>
        prev.map((art) => {
          if (art.id !== b.artisanId) return art;
          return {
            ...art,
            completedJobsCount: art.completedJobsCount + 1,
            escrowSuccessRate: 100,
          };
        })
      );

      // Check if artisan was referred by affiliate & credit commission!
      if (b.referredByConnectorCode && !b.connectorCommissionCredited) {
        const commissionAmount = Math.round(b.platformFeeNaira * (affiliateProfile.commissionRatePercent / 100));
        setAffiliateProfile((prev) => {
          const updatedArtisans = prev.attributedArtisans.map((att) => {
            if (att.artisanId === b.artisanId) {
              return {
                ...att,
                completedEscrowJobs: att.completedEscrowJobs + 1,
                grossVolumeNaira: att.grossVolumeNaira + b.budgetNaira,
                commissionEarnedNaira: att.commissionEarnedNaira + commissionAmount,
              };
            }
            return att;
          });

          return {
            ...prev,
            totalVolumeNaira: prev.totalVolumeNaira + b.budgetNaira,
            totalEarningsNaira: prev.totalEarningsNaira + commissionAmount,
            availableBalanceNaira: prev.availableBalanceNaira + commissionAmount,
            attributedArtisans: updatedArtisans,
          };
        });
      }
    }

    showToast('Payment released to artisan wallet. Job successfully concluded!');
  };

  const raiseDispute = (
    bookingId: string,
    reason: string,
    details: string,
    images: string[] = []
  ) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        return {
          ...b,
          escrowStatus: 'IN_DISPUTE',
          dispute: {
            id: `disp-${Date.now()}`,
            raisedBy: 'customer',
            reason,
            evidenceText: details,
            evidenceImages: images,
            openedAt: new Date().toISOString(),
            status: 'UNDER_REVIEW',
          },
          updates: [
            ...b.updates,
            {
              id: `u-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'customer',
              authorName: b.customerName,
              text: `Dispute escalated: "${reason}". Escrow frozen until mediator arbitration.`,
            },
          ],
        };
      })
    );
    showToast('Dispute filed. Escrow funds safely frozen. Amana Mediator assigned.');
  };

  const resolveDispute = (
    bookingId: string,
    settlementType: 'FULL_REFUND' | 'FULL_PAYOUT' | 'PARTIAL_SPLIT',
    customerAmount: number,
    providerAmount: number,
    mediatorNote: string
  ) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const newStatus: EscrowStatus =
          settlementType === 'FULL_REFUND'
            ? 'REFUNDED_TO_CUSTOMER'
            : settlementType === 'FULL_PAYOUT'
            ? 'RELEASED_TO_PROVIDER'
            : 'SPLIT_SETTLED';

        return {
          ...b,
          escrowStatus: newStatus,
          dispute: b.dispute
            ? {
                ...b.dispute,
                status: 'RESOLVED',
                settlementType,
                settlementCustomerAmount: customerAmount,
                settlementProviderAmount: providerAmount,
                resolutionSummary: mediatorNote,
              }
            : undefined,
          updates: [
            ...b.updates,
            {
              id: `u-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'mediator',
              authorName: 'Amana Arbitrator (Lagos Guild)',
              text: `Dispute Resolved (${settlementType}): ₦${customerAmount.toLocaleString()} refunded to customer, ₦${providerAmount.toLocaleString()} released to artisan. Verdict: ${mediatorNote}`,
            },
          ],
        };
      })
    );
    showToast('Dispute resolution executed. Funds automatically distributed per verdict.');
  };

  const addCommunityVouch = (
    artisanId: string,
    voucherName: string,
    voucherRole: string,
    relationship: string,
    comment: string
  ) => {
    const newVouch: CommunityVouch = {
      id: `vouch-${Date.now()}`,
      voucherName,
      voucherRole,
      relationship,
      date: 'Today',
      phoneOrContactMasked: '+234 80* *** ****',
      verifiedStatus: true,
      comment,
    };

    setArtisans((prev) =>
      prev.map((art) => {
        if (art.id !== artisanId) return art;
        return {
          ...art,
          communityVouches: [newVouch, ...art.communityVouches],
        };
      })
    );
    showToast(`Community vouch from ${voucherName} recorded & verified!`);
  };

  const registerArtisan = (
    name: string,
    phone: string,
    trade: any,
    city: any,
    area: string,
    about: string,
    baseRate: number,
    nin: string,
    tradeTestCert: string,
    connectorCode?: string
  ): Artisan => {
    const newArtisan: Artisan = {
      id: `artisan-${Date.now()}`,
      name,
      phone,
      trade,
      city,
      area,
      avatar: INITIAL_ARTISANS[0].avatar,
      experienceYears: 4,
      baseRatePerHour: baseRate,
      completedJobsCount: 0,
      rating: 5.0,
      reviewCount: 0,
      escrowSuccessRate: 100,
      ninVerified: true,
      ninMasked: nin.length > 5 ? `${nin.slice(0, 3)}*****${nin.slice(-2)}` : 'Verified',
      bvnVerified: true,
      tradeTestCert: tradeTestCert || 'Federal Ministry of Labour Trade Test Grade 2',
      about,
      referredByConnectorCode: connectorCode,
      communityVouches: [],
      portfolio: [],
    };

    setArtisans((prev) => [newArtisan, ...prev]);

    // If registered via connector affiliate code, attribute to affiliate
    if (connectorCode && connectorCode.toUpperCase() === affiliateProfile.code.toUpperCase()) {
      setAffiliateProfile((prev) => {
        const nextActiveCount = prev.activeArtisansCount + 1;
        let tier: 'Bronze' | 'Silver' | 'Gold' = 'Bronze';
        let rate = 10;
        if (nextActiveCount >= 15) {
          tier = 'Gold';
          rate = 15;
        } else if (nextActiveCount >= 5) {
          tier = 'Silver';
          rate = 12.5;
        }

        return {
          ...prev,
          signupsCount: prev.signupsCount + 1,
          activeArtisansCount: nextActiveCount,
          tier,
          commissionRatePercent: rate,
          attributedArtisans: [
            {
              artisanId: newArtisan.id,
              artisanName: newArtisan.name,
              trade: newArtisan.trade,
              signupDate: 'Today',
              status: 'Active & Verified',
              completedEscrowJobs: 0,
              grossVolumeNaira: 0,
              commissionEarnedNaira: 0,
              commissionMonthsRemaining: 3,
            },
            ...prev.attributedArtisans,
          ],
        };
      });
      showToast(`Artisan enrolled! Attributed to connector ${connectorCode}.`);
    } else {
      showToast('Artisan profile verified with NIN & onboarded to Amana.');
    }

    return newArtisan;
  };

  const withdrawAffiliateBalance = (bank: BankAccount, amount: number) => {
    if (amount > affiliateProfile.availableBalanceNaira) {
      showToast('Insufficient available wallet balance');
      return { success: false, ref: '' };
    }

    const transferRef = `TRF_${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    setAffiliateProfile((prev) => ({
      ...prev,
      availableBalanceNaira: prev.availableBalanceNaira - amount,
      bankAccount: bank,
      payoutHistory: [
        {
          id: `payout-${Date.now()}`,
          date: 'Just now',
          amountNaira: amount,
          bankName: bank.bankName,
          accountNumber: bank.accountNumber,
          paystackTransferRef: transferRef,
          status: 'SUCCESSFUL',
        },
        ...prev.payoutHistory,
      ],
    }));

    showToast(`₦${amount.toLocaleString()} transferred to ${bank.bankName} (${bank.accountNumber}) via Paystack.`);
    return { success: true, ref: transferRef };
  };

  const recordAffiliateClick = () => {
    setAffiliateProfile((prev) => ({
      ...prev,
      clicksCount: prev.clicksCount + 1,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        artisans,
        bookings,
        affiliateProfile,
        customerReferral,
        selectedArtisan,
        setSelectedArtisan,
        paystackModal,
        openPaystackCheckout,
        closePaystackModal,
        createBooking,
        fundEscrow,
        startJobWork,
        requestJobInspection,
        releaseEscrow,
        raiseDispute,
        resolveDispute,
        addCommunityVouch,
        registerArtisan,
        withdrawAffiliateBalance,
        recordAffiliateClick,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
