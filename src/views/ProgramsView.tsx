import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROGRAMS } from '../data/mockData';
import type { DisciplineType } from '../types/studio';
import { CheckCircle2 } from 'lucide-react';

interface ProgramsViewProps {
  onNavigate: (view: string, params?: any) => void;
  onOpenBooking: (slot?: any) => void;
  initialFilter?: DisciplineType | 'all';
}

export const ProgramsView: React.FC<ProgramsViewProps> = ({ onNavigate, onOpenBooking, initialFilter = 'all' }) => {
  const [filter, setFilter] = useState<string>(initialFilter);

  const filtered = filter === 'all' ? PROGRAMS : PROGRAMS.filter(p => p.discipline === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          MOVEMENT DIRECTORY
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          CURATED DISCIPLINES
        </h1>
        <p className="text-sm text-[#4A5568] leading-relaxed">
          From high-altitude aerial flight to sensual floorwork and deep muscular sculpt, each curriculum is crafted with safety and artistic expression.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {[
            { id: 'all', label: 'All Programs' },
            { id: 'aerial', label: 'Aerial Silks & Lyra' },
            { id: 'pole', label: 'Contemporary Pole' },
            { id: 'dance', label: 'Heels & Commercial' },
            { id: 'fitness', label: 'Soma Sculpt' },
            { id: 'kids', label: 'Youth Academy' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`text-xs font-medium uppercase tracking-wider px-5 py-2.5 rounded-full transition-all ${
                filter === tab.id
                  ? 'bg-[#121316] text-[#FAF8F5] shadow-sm'
                  : 'bg-white border border-[#EBE6DD] text-[#8C857B] hover:text-[#121316]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((prog) => (
          <motion.div
            key={prog.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden border border-[#EBE6DD] luxury-card-shadow luxury-card-hover flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#5F6450]">
                  {prog.level}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <span className="text-[10px] font-mono text-[#8C857B] uppercase tracking-widest block">
                  {prog.duration} • ${prog.price} AUD
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#121316]">
                  {prog.title}
                </h3>
                <p className="text-xs text-[#8C857B] leading-relaxed">
                  {prog.longDescription}
                </p>

                <div className="pt-2 space-y-1 text-xs text-[#4A5568]">
                  {prog.highlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5F6450] flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex gap-3">
              <button
                onClick={() => onOpenBooking()}
                className="flex-1 bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-3.5 rounded-full font-semibold transition-colors"
              >
                RESERVE PASS
              </button>
              <button
                onClick={() => onNavigate('program-detail', { id: prog.id })}
                className="px-4 border border-[#EBE6DD] hover:bg-[#F5F2EC] text-[#121316] rounded-full text-xs font-mono"
              >
                →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
