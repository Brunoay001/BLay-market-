import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  CreditCard,
  Building2,
  PhoneCall,
  Lock,
  CheckCircle2,
  ShieldAlert,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';

export const PaystackModal: React.FC = () => {
  const { paystackModal, closePaystackModal } = useApp();
  const [channel, setChannel] = useState<'card' | 'transfer' | 'ussd' | 'bank'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  // Card Form State
  const [cardNumber, setCardNumber] = useState('5399 4120 8821 4092');
  const [cardExpiry, setCardExpiry] = useState('11/28');
  const [cardCvv, setCardCvv] = useState('419');

  if (!paystackModal.isOpen) return null;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      const generatedRef = `PSTK_ESCROW_${Math.floor(10000000 + Math.random() * 90000000)}`;

      setTimeout(() => {
        paystackModal.onSuccess(
          generatedRef,
          channel === 'card'
            ? 'Paystack Card (Mastercard)'
            : channel === 'transfer'
            ? 'Paystack Dedicated Transfer (Wema)'
            : channel === 'ussd'
            ? 'Paystack USSD (*737#)'
            : 'Paystack Bank Direct'
        );
        setIsSuccess(false);
      }, 1200);
    }, 1500);
  };

  const copyVirtualAccount = () => {
    navigator.clipboard?.writeText('9928104812');
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full overflow-hidden shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200">
        {/* Paystack Header */}
        <div className="bg-[#0BA4DB] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center font-black text-[#0BA4DB] text-sm">
              P
            </div>
            <div>
              <div className="text-xs font-mono tracking-wider uppercase font-bold text-sky-100">
                Paystack Escrow Gateway
              </div>
              <div className="text-[11px] text-sky-100">Secured with Amana Trust Vault</div>
            </div>
          </div>

          <button
            onClick={closePaystackModal}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Amount Summary */}
        <div className="bg-stone-50 border-b border-stone-200 p-4 text-center">
          <div className="text-xs text-stone-500 font-medium">Payment into Escrow</div>
          <div className="text-2xl font-black text-stone-900 font-mono tracking-tight tabular-nums mt-0.5">
            ₦{paystackModal.amountNaira.toLocaleString()}
          </div>
          <div className="text-[11px] text-stone-500 truncate max-w-xs mx-auto mt-0.5">
            {paystackModal.title}
          </div>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-stone-900 font-display">
              Escrow Deposit Confirmed!
            </h3>
            <p className="text-xs text-stone-500 max-w-xs mx-auto">
              Your payment has been successfully secured in Paystack Escrow. The artisan has been notified to commence work.
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {/* Channel Tabs */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-stone-100 rounded-lg text-xs font-semibold">
              <button
                type="button"
                onClick={() => setChannel('card')}
                className={`py-1.5 rounded-md flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  channel === 'card'
                    ? 'bg-white text-[#0BA4DB] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span className="text-[10px]">Card</span>
              </button>

              <button
                type="button"
                onClick={() => setChannel('transfer')}
                className={`py-1.5 rounded-md flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  channel === 'transfer'
                    ? 'bg-white text-[#0BA4DB] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span className="text-[10px]">Transfer</span>
              </button>

              <button
                type="button"
                onClick={() => setChannel('ussd')}
                className={`py-1.5 rounded-md flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  channel === 'ussd'
                    ? 'bg-white text-[#0BA4DB] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span className="text-[10px]">USSD</span>
              </button>

              <button
                type="button"
                onClick={() => setChannel('bank')}
                className={`py-1.5 rounded-md flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  channel === 'bank'
                    ? 'bg-white text-[#0BA4DB] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span className="text-[10px]">Bank</span>
              </button>
            </div>

            {/* Channel Views */}
            {channel === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-white border border-stone-300 rounded-lg text-stone-900 focus:border-[#0BA4DB] focus:outline-none"
                    placeholder="0000 0000 0000 0000"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      Valid Till (MM/YY)
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-white border border-stone-300 rounded-lg text-stone-900 focus:border-[#0BA4DB] focus:outline-none"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      CVV
                    </label>
                    <input
                      type="password"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-white border border-stone-300 rounded-lg text-stone-900 focus:border-[#0BA4DB] focus:outline-none"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            )}

            {channel === 'transfer' && (
              <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3 space-y-2 text-xs">
                <div className="text-[11px] text-sky-900 font-medium">
                  Transfer exact amount to Paystack Escrow Virtual Account:
                </div>
                <div className="bg-white p-2.5 rounded border border-sky-200 flex items-center justify-between font-mono">
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase font-sans">Wema Bank / Paystack Titan</div>
                    <div className="text-sm font-bold text-stone-900 tracking-wider">9928104812</div>
                  </div>
                  <button
                    onClick={copyVirtualAccount}
                    className="p-1.5 text-stone-500 hover:text-stone-800 bg-stone-100 rounded transition-colors flex items-center gap-1 text-[11px] cursor-pointer"
                  >
                    {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAccount ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-[10px] text-stone-500">
                  Account expires in 30 minutes. Real-time automatic webhook confirmation.
                </div>
              </div>
            )}

            {channel === 'ussd' && (
              <div className="space-y-2 text-xs">
                <div className="text-stone-600 font-medium">Select your bank for instant USSD prompt:</div>
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 font-mono text-center">
                  <div className="text-sm font-bold text-stone-900">*737*2*00# (GTBank)</div>
                  <div className="text-[10px] text-stone-500 mt-1">Dial on your registered SIM to authorize</div>
                </div>
              </div>
            )}

            {channel === 'bank' && (
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 text-xs text-stone-600 space-y-1">
                <div className="font-semibold text-stone-800">Direct Bank Authorisation:</div>
                <div>Log in through Kuda Bank, OPay, or Zenith app to confirm instant 1-tap mandate.</div>
              </div>
            )}

            {/* Pay Button */}
            <button
              type="button"
              disabled={isProcessing}
              onClick={handlePay}
              className="w-full py-3 bg-[#0BA4DB] hover:bg-[#0991c2] text-white text-xs font-bold rounded-lg transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authorizing with Paystack...</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Pay ₦{paystackModal.amountNaira.toLocaleString()} into Escrow</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400 font-mono">
              <Lock className="w-3 h-3 text-emerald-600" />
              <span>PCI-DSS Level 1 &middot; 256-Bit SSL Encryption</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
