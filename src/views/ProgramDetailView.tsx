import React from 'react';
import { PROGRAMS, TIMETABLE } from '../data/mockData';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

interface ProgramDetailViewProps {
  programId: string;
  onNavigate: (view: string, params?: any) => void;
  onOpenBooking: (slot?: any) => void;
}

export const ProgramDetailView: React.FC<ProgramDetailViewProps> = ({ programId, onNavigate, onOpenBooking }) => {
  const program = PROGRAMS.find(p => p.id === programId) || PROGRAMS[0];
  const relatedSlots = TIMETABLE.filter(s => s.programId === program.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <button
        onClick={() => onNavigate('programs')}
        className="inline-flex items-center gap-2 text-xs font-mono text-[#8C857B] hover:text-[#121316] uppercase tracking-widest"
      >
        <ArrowLeft className="w-4 h-4" /> BACK TO ALL PROGRAMS
      </button>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-bold">
            {program.discipline} • {program.level} LEVEL
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl uppercase tracking-wider text-[#121316]">
            {program.title}
          </h1>
          <p className="text-lg font-serif italic text-[#5F6450]">
            "{program.subtitle}"
          </p>
          <p className="text-sm text-[#4A5568] leading-relaxed">
            {program.longDescription}
          </p>

          <div className="p-6 bg-white rounded-2xl border border-[#EBE6DD] space-y-3">
            <span className="text-xs font-mono text-[#8C857B] uppercase block">WHAT TO BRING & PREPARE:</span>
            <ul className="space-y-1.5 text-xs text-[#121316]">
              {program.equipmentNeeded.map((eq, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#5F6450]" />
                  <span>{eq}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onOpenBooking(relatedSlots[0])}
              className="bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest px-8 py-4 rounded-full font-semibold transition-colors shadow-lg"
            >
              BOOK THIS CLASS (${program.price} AUD)
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[#EBE6DD]">
            <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Program Highlights */}
      <div className="bg-[#F5F2EC] p-8 rounded-3xl border border-[#EBE6DD] space-y-6">
        <h3 className="font-serif text-2xl text-[#121316] uppercase">CURRICULUM HIGHLIGHTS</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {program.highlights.map((h, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-[#EBE6DD] text-xs text-[#121316] font-medium flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
