import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface JournalViewProps {
  onNavigate: (view: string, params?: any) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({ onNavigate }) => {
  const articles = [
    {
      id: 'art-1',
      title: 'The Biomechanics of High-Altitude Aerial Flight',
      date: 'August 2, 2026',
      category: 'Movement Science',
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop',
      snippet: 'How shoulder girdle stabilization and latissimus engagement protect joint integrity during rotational drops.'
    },
    {
      id: 'art-2',
      title: 'Sensual Pole Artistry: Moving Beyond Technique',
      date: 'July 24, 2026',
      category: 'Artistic Philosophy',
      image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=800&auto=format&fit=crop',
      snippet: 'Exploring floorwork transitions, micro-weight transfers, and spatial presence in contemporary pole.'
    },
    {
      id: 'art-3',
      title: 'Architectural Movement Spaces and Psychological Flow',
      date: 'July 10, 2026',
      category: 'Studio Architecture',
      image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=800&auto=format&fit=crop',
      snippet: 'Why ceiling height, warm recessed lighting, and acoustic isolation accelerate athletic mastery.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          KINETIC EDITORIAL DISPATCHES
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          THE MOVEMENT JOURNAL
        </h1>
        <p className="text-sm text-[#4A5568]">
          Articles on biomechanics, dance artistry, aerial rigging protocols, and high-performance recovery.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art) => (
          <div
            key={art.id}
            onClick={() => onNavigate('journal')}
            className="bg-white rounded-3xl overflow-hidden border border-[#EBE6DD] luxury-card-shadow luxury-card-hover cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] relative overflow-hidden">
                <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 space-y-3">
                <span className="text-[10px] font-mono text-[#5F6450] uppercase tracking-widest block font-bold">
                  {art.category} • {art.date}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#121316] leading-snug">
                  {art.title}
                </h3>
                <p className="text-xs text-[#8C857B] leading-relaxed">
                  {art.snippet}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <span className="text-xs font-semibold text-[#121316] hover:text-[#5F6450] flex items-center gap-1">
                READ ARTICLE <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
