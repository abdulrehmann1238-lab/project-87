import React from 'react';

interface NotFoundViewProps {
  onNavigate: (view: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
      <span className="font-mono text-xs tracking-widest text-[#C5A059] uppercase block">ERROR 404</span>
      <h1 className="font-serif text-6xl sm:text-8xl uppercase tracking-wider text-[#121316]">
        PAGE OUT OF BOUNDS
      </h1>
      <p className="text-sm text-[#8C857B] max-w-md mx-auto">
        The requested movement pathway does not exist or has been relocated.
      </p>
      <button
        onClick={() => onNavigate('home')}
        className="bg-[#121316] text-white text-xs uppercase tracking-widest px-8 py-3.5 rounded-full font-semibold"
      >
        RETURN TO SANCTUARY HOMEPAGE →
      </button>
    </div>
  );
};
