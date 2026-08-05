import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          DIRECT CONCIERGE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          CONTACT SANCTUARY
        </h1>
        <p className="text-sm text-[#4A5568]">
          Our client experience concierge is available 7 days a week to assist with enrolments, private lessons, and studio hire.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: Studio Locations */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-[#EBE6DD] space-y-4">
            <h3 className="font-serif text-2xl uppercase text-[#121316]">MELBOURNE FLAGSHIP</h3>
            <p className="text-xs text-[#8C857B] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
              142 Chapel Street, South Yarra VIC 3141
            </p>
            <p className="text-xs text-[#8C857B] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C5A059]" /> +61 (03) 9827 4000
            </p>
            <p className="text-xs text-[#8C857B] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#C5A059]" /> melbourne@kineticstudio.com.au
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#EBE6DD] space-y-4">
            <h3 className="font-serif text-2xl uppercase text-[#121316]">SYDNEY FLAGSHIP</h3>
            <p className="text-xs text-[#8C857B] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
              88 Oxford Street, Paddington NSW 2021
            </p>
            <p className="text-xs text-[#8C857B] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C5A059]" /> +61 (02) 9331 8000
            </p>
            <p className="text-xs text-[#8C857B] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#C5A059]" /> sydney@kineticstudio.com.au
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#EBE6DD] shadow-sm">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#5F6450] mx-auto" />
              <h3 className="font-serif text-3xl uppercase text-[#121316]">MESSAGE TRANSMITTED</h3>
              <p className="text-xs text-[#8C857B] max-w-sm mx-auto">
                Thank you. Our studio concierge will contact you within 2 hours during studio operating times.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-serif text-2xl uppercase text-[#121316]">SEND CONCIERGE INQUIRY</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <label className="text-[#8C857B] font-mono uppercase block mb-1">Your Name</label>
                  <input required type="text" placeholder="Sophia Thorne" className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5F6450]" />
                </div>
                <div>
                  <label className="text-[#8C857B] font-mono uppercase block mb-1">Email Address</label>
                  <input required type="email" placeholder="sophia@example.com" className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5F6450]" />
                </div>
              </div>

              <div className="text-xs font-sans">
                <label className="text-[#8C857B] font-mono uppercase block mb-1">Inquiry Topic</label>
                <select className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5F6450]">
                  <option>Class Enrolments & Memberships</option>
                  <option>Private 1-on-1 Coaching</option>
                  <option>Studio Hire Inquiry</option>
                  <option>Media & Brand Partnerships</option>
                </select>
              </div>

              <div className="text-xs font-sans">
                <label className="text-[#8C857B] font-mono uppercase block mb-1">Your Message</label>
                <textarea required rows={4} placeholder="How can our concierge assist you?" className="w-full bg-[#F5F2EC] border border-[#EBE6DD] rounded-xl p-4 text-sm focus:outline-none focus:border-[#5F6450]"></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-4 rounded-full font-semibold transition-colors"
              >
                SUBMIT INQUIRY →
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
