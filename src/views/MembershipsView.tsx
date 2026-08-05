import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface MembershipsViewProps {
  onOpenBooking: () => void;
}

export const MembershipsView: React.FC<MembershipsViewProps> = ({ onOpenBooking }) => {
  const [billingCycle, setBillingCycle] = useState<'weekly' | 'annual'>('weekly');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          MEMBERSHIP PRIVILEGES
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          ACCESS PASSES & PRICING
        </h1>
        <p className="text-sm text-[#4A5568]">
          Choose between flexible casual drop-ins, class multi-packs, or unlimited movement VIP memberships.
        </p>

        {/* Toggle */}
        <div className="flex justify-center gap-2 pt-4">
          <div className="bg-[#F5F2EC] p-1.5 rounded-full border border-[#EBE6DD] flex items-center">
            <button
              onClick={() => setBillingCycle('weekly')}
              className={`text-xs font-mono uppercase px-5 py-2 rounded-full transition-all ${
                billingCycle === 'weekly' ? 'bg-[#121316] text-white' : 'text-[#8C857B]'
              }`}
            >
              Weekly Pass
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`text-xs font-mono uppercase px-5 py-2 rounded-full transition-all ${
                billingCycle === 'annual' ? 'bg-[#121316] text-white' : 'text-[#8C857B]'
              }`}
            >
              Annual Privileges (Save 20%)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: 'Casual Drop-In Pass',
            price: billingCycle === 'weekly' ? '$38 AUD' : '$30 AUD',
            desc: 'Ideal for visitors and occasional movement training.',
            features: [
              'Access to 1 Aerial, Dance or Pole session',
              'Complimentary studio mat & grip towel',
              'Valid across Melbourne & Sydney flagships',
              '7-day booking window'
            ],
            popular: false
          },
          {
            name: '10-Class Movement Pack',
            price: '$320 AUD',
            desc: 'Save $60 AUD across all disciplines over 90 days.',
            features: [
              'Valid for 10 sessions across all programs',
              'Shareable with 1 friend',
              'Priority 14-day advance booking window',
              '10% discount on KINETIC Grip Tech'
            ],
            popular: true
          },
          {
            name: 'Unlimited VIP Residency',
            price: billingCycle === 'weekly' ? '$85 AUD/wk' : '$68 AUD/wk',
            desc: 'Complete unlimited access to all classes, studio hire discounts & masterclasses.',
            features: [
              'Unlimited Aerial, Pole, Dance & Sculpt classes',
              'Free access to Open Studio Practice slots',
              '20% discount on Visiting Masterclasses',
              '1x Complimentary private lesson per quarter'
            ],
            popular: false
          }
        ].map((tier, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-3xl p-8 border flex flex-col justify-between space-y-6 ${
              tier.popular
                ? 'border-[#5F6450] shadow-2xl ring-2 ring-[#5F6450]/20 relative'
                : 'border-[#EBE6DD] shadow-sm'
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#5F6450] text-white text-[10px] font-mono tracking-widest px-4 py-1 rounded-full uppercase">
                MOST POPULAR CHOICE
              </span>
            )}

            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-[#121316]">{tier.name}</h3>
              <p className="text-xs text-[#8C857B]">{tier.desc}</p>
              <div className="font-serif text-4xl font-extrabold text-[#121316]">{tier.price}</div>

              <hr className="border-[#EBE6DD]" />

              <ul className="space-y-3 text-xs text-[#4A5568]">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5F6450] flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={onOpenBooking}
              className={`w-full text-xs uppercase tracking-widest py-4 rounded-full font-semibold transition-colors ${
                tier.popular
                  ? 'bg-[#5F6450] hover:bg-[#121316] text-white'
                  : 'bg-[#121316] hover:bg-[#5F6450] text-white'
              }`}
            >
              SELECT PASS & RECOGNIZE →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
