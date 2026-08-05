import React, { useState } from 'react';
import { STUDIO_SPACES } from '../data/mockData';
import { Calculator } from 'lucide-react';

export const StudioHireView: React.FC = () => {
  const [selectedSpace, setSelectedSpace] = useState(STUDIO_SPACES[0]);
  const [hours, setHours] = useState(3);
  const [hasLighting, setHasLighting] = useState(true);

  const calculateEstimate = () => {
    const base = selectedSpace.hourlyRate * hours;
    const lightingFee = hasLighting ? 50 : 0;
    return base + lightingFee;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          ARCHITECTURAL RESIDENCY
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          STUDIO HIRE & RATES
        </h1>
        <p className="text-sm text-[#4A5568]">
          Hire our load-tested aerial halls, mirror grand spaces, and soundproofed pole vaults for rehearsals, film shoots, and private workshops.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Spaces Selection */}
        <div className="lg:col-span-7 space-y-6">
          {STUDIO_SPACES.map((space) => (
            <div
              key={space.id}
              onClick={() => setSelectedSpace(space)}
              className={`p-6 rounded-3xl border cursor-pointer transition-all flex flex-col sm:flex-row gap-6 items-center ${
                selectedSpace.id === space.id
                  ? 'border-[#5F6450] bg-white shadow-lg ring-2 ring-[#5F6450]/20'
                  : 'border-[#EBE6DD] bg-[#FAF8F5] hover:bg-white'
              }`}
            >
              <img src={space.image} alt={space.name} className="w-full sm:w-36 h-36 rounded-2xl object-cover" />
              <div className="space-y-2 flex-1">
                <span className="text-[10px] font-mono text-[#5F6450] uppercase font-bold">{space.capacity} • {space.height} CEILING</span>
                <h3 className="font-serif text-2xl font-bold text-[#121316]">{space.name}</h3>
                <p className="text-xs text-[#8C857B]">{space.tagline}</p>
                <span className="font-serif text-xl font-bold text-[#121316] block">${space.hourlyRate} AUD / HR</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Hourly Rate Calculator Widget */}
        <div className="lg:col-span-5">
          <div className="bg-white p-8 rounded-3xl border border-[#EBE6DD] shadow-xl space-y-6 sticky top-28">
            <div className="flex items-center gap-2 border-b border-[#EBE6DD] pb-4">
              <Calculator className="w-5 h-5 text-[#C5A059]" />
              <h3 className="font-serif text-2xl uppercase text-[#121316]">HIRE RATE CALCULATOR</h3>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="text-[#8C857B] font-mono uppercase block mb-1">Selected Hall:</label>
                <span className="font-bold text-[#121316] text-sm">{selectedSpace.name}</span>
              </div>

              <div>
                <label className="text-[#8C857B] font-mono uppercase block mb-1">Duration (Hours): {hours} hrs</label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-[#5F6450]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="lighting"
                  checked={hasLighting}
                  onChange={(e) => setHasLighting(e.target.checked)}
                  className="accent-[#5F6450] w-4 h-4"
                />
                <label htmlFor="lighting" className="text-[#121316]">Include Pro Aputure Continuous Lighting Rig (+$50 flat)</label>
              </div>

              <div className="pt-4 border-t border-[#EBE6DD] flex justify-between items-center">
                <span className="text-sm font-serif text-[#8C857B]">ESTIMATED TOTAL HIRE:</span>
                <span className="font-mono text-3xl font-extrabold text-[#5F6450]">${calculateEstimate()} AUD</span>
              </div>

              <button
                onClick={() => alert(`Studio Hire inquiry submitted for ${selectedSpace.name} (${hours} hours). Our events director will contact you within 2 hours.`)}
                className="w-full bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-4 rounded-full font-semibold transition-colors"
              >
                SUBMIT FORMAL INQUIRY →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
