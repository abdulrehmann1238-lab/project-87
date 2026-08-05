import React from 'react';

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      
      {/* Editorial Header */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          BRAND MANIFESTO & ARCHITECTURE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          THE KINETIC SANCTUARY
        </h1>
        <p className="text-base text-[#4A5568] leading-relaxed italic font-serif">
          "Physical movement is not a chore to endure. It is an elevated form of living architecture."
        </p>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#121316] uppercase">
            ARCHITECTURAL MOVEMENT FACILITY
          </h2>
          <p className="text-xs text-[#4A5568] leading-relaxed">
            Every studio hall at KINETIC is load-tested by certified structural engineers to support dynamic flight forces up to 24 kilonewtons. Our floors feature custom 5-layer Harlequin sprung dance surfaces designed to absorb micro-impact and protect ankles, knees, and spinal alignment.
          </p>
          <p className="text-xs text-[#4A5568] leading-relaxed">
            From warm ambient recessed LED strips to custom soundproofing and climate-controlled air filtration systems, every detail is engineered to create an immersive, sanctuary-like environment.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[#EBE6DD]">
            <img
              src="https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=1200&auto=format&fit=crop"
              alt="KINETIC Architectural Hall"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {[
          { title: 'Biomechanical Safety', desc: 'No ego. Every move is taught with progressive safety cues and physical spotters.' },
          { title: 'Artistic Freedom', desc: 'We encourage emotional vulnerability and self-expression through physical storytelling.' },
          { title: 'Uncompromising Quality', desc: 'From Italian ECONYL activewear to custom brass poles andDevialet audio arrays.' }
        ].map((v, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-[#EBE6DD] space-y-3">
            <h3 className="font-serif text-2xl font-bold text-[#121316]">{v.title}</h3>
            <p className="text-xs text-[#8C857B] leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
};
