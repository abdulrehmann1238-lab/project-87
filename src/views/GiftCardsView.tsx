import React, { useState } from 'react';
import { Gift, CheckCircle2, Sparkles } from 'lucide-react';

export const GiftCardsView: React.FC = () => {
  const [amount, setAmount] = useState<number>(150);
  const [recipientName, setRecipientName] = useState<string>('Sarah Jenkins');
  const [senderName, setSenderName] = useState<string>('Alex Thorne');
  const [message, setMessage] = useState<string>('Enjoy high-altitude aerial flight at KINETIC!');
  const [purchased, setPurchased] = useState(false);

  const voucherCode = 'GIFT-KIN-' + Math.floor(1000 + Math.random() * 9000);

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setPurchased(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          DIGITAL LUXURY VOUCHER
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          GIFT OF MOVEMENT
        </h1>
        <p className="text-sm text-[#4A5568]">
          Surprise loved ones with access to Aerial Silks, Contemporary Pole, Commercial Heels, or Soma Sculpt.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Customizer Controls */}
        <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-[#EBE6DD] shadow-sm space-y-6">
          <h3 className="font-serif text-2xl uppercase text-[#121316]">CUSTOMIZE GIFT CARD</h3>

          <div className="space-y-4 text-xs font-sans">
            <div>
              <label className="text-[#8C857B] font-mono uppercase block mb-2">Select Gift Value (AUD):</label>
              <div className="flex flex-wrap gap-2">
                {[50, 100, 150, 250, 500].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className={`px-4 py-2.5 rounded-xl font-mono text-sm font-bold border transition-colors ${
                      amount === val
                        ? 'bg-[#121316] text-white border-[#121316]'
                        : 'bg-[#F5F2EC] text-[#121316] border-[#EBE6DD]'
                    }`}
                  >
                    ${val} AUD
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[#8C857B] font-mono uppercase block mb-1">Recipient Name:</label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5F6450]"
              />
            </div>

            <div>
              <label className="text-[#8C857B] font-mono uppercase block mb-1">Sender Name:</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5F6450]"
              />
            </div>

            <div>
              <label className="text-[#8C857B] font-mono uppercase block mb-1">Personal Message:</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl p-4 text-sm focus:outline-none focus:border-[#5F6450]"
              />
            </div>

            <button
              onClick={handlePurchase}
              className="w-full bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-4 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Gift className="w-4 h-4 text-[#C5A059]" />
              PURCHASE GIFT VOUCHER (${amount} AUD)
            </button>
          </div>
        </div>

        {/* Right: Live Voucher Card Preview */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-gradient-to-br from-[#121316] via-[#1A1C20] to-[#2B2D33] text-white p-8 rounded-3xl shadow-2xl border border-white/10 space-y-8 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-serif text-3xl tracking-[0.2em] font-light uppercase block">
                  K I N E T I C
                </span>
                <span className="text-[9px] tracking-[0.3em] text-[#C5A059] uppercase font-mono">
                  DIGITAL GIFT RESIDENCY
                </span>
              </div>
              <Sparkles className="w-8 h-8 text-[#C5A059]" />
            </div>

            <div className="py-4 space-y-2">
              <span className="text-[10px] font-mono text-[#8C857B] uppercase block">PREPARED ESPECIALLY FOR</span>
              <h4 className="font-serif text-3xl font-light text-[#E5DFC9]">{recipientName || 'Recipient Name'}</h4>
              <p className="text-xs text-[#8C857B] italic">"{message}"</p>
            </div>

            <div className="flex justify-between items-end border-t border-white/10 pt-4">
              <div>
                <span className="text-[9px] font-mono text-[#8C857B] uppercase block">FROM: {senderName || 'Sender'}</span>
                <span className="text-[9px] font-mono text-[#C5A059] uppercase block mt-1">VOUCHER CODE: {voucherCode}</span>
              </div>
              <div className="text-right">
                <span className="font-mono text-3xl font-bold text-white">${amount} AUD</span>
              </div>
            </div>
          </div>

          {purchased && (
            <div className="bg-[#5F6450]/20 border border-[#5F6450] p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#C5A059] mx-auto" />
              <h4 className="font-serif text-xl text-[#121316]">GIFT CARD DISPATCHED!</h4>
              <p className="text-xs text-[#8C857B]">The digital PDF voucher has been generated with code {voucherCode}.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
