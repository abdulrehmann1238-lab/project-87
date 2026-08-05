import React from 'react';
import { EVENTS } from '../data/mockData';
import { MapPin, Ticket } from 'lucide-react';

interface EventsViewProps {
  onOpenBooking: () => void;
}

export const EventsView: React.FC<EventsViewProps> = ({ onOpenBooking }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          VISITING MASTERCLASSES
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          EVENTS & WORKSHOPS
        </h1>
        <p className="text-sm text-[#4A5568]">
          Intensive masterclasses hosted by visiting international aerialists, cabaret directors, and elite biomechanics researchers.
        </p>
      </div>

      <div className="space-y-8">
        {EVENTS.map((evt) => (
          <div
            key={evt.id}
            className="bg-white rounded-3xl border border-[#EBE6DD] luxury-card-shadow overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 lg:p-8"
          >
            <div className="lg:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden">
              <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5F6450]">
                <span className="bg-[#5F6450]/10 px-3 py-1 rounded-full font-bold">{evt.date}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {evt.location}</span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-[#121316]">{evt.title}</h3>
              <p className="text-xs text-[#8C857B] font-semibold">{evt.instructor}</p>
              <p className="text-xs text-[#4A5568] leading-relaxed">{evt.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-[#EBE6DD]">
                <div>
                  <span className="text-xs font-mono text-red-600 block font-bold">{evt.spotsLeft} SPOTS REMAINING</span>
                  <span className="font-serif text-2xl font-bold text-[#121316]">${evt.price} AUD</span>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest px-8 py-3.5 rounded-full font-semibold transition-colors flex items-center gap-2"
                >
                  <Ticket className="w-4 h-4 text-[#C5A059]" />
                  RESERVE WORKSHOP TICKET
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
