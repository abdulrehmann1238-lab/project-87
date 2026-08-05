import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, Gauge, CheckCircle2, Camera } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenAdmin: () => void;
  onOpenSEO: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin, onOpenSEO }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [melbourneTime, setMelbourneTime] = useState('');
  const [sydneyTime, setSydneyTime] = useState('');

  useEffect(() => {
    const updateTimes = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Australia/Melbourne',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      };
      setMelbourneTime(new Intl.DateTimeFormat('en-AU', options).format(new Date()));
      setSydneyTime(new Intl.DateTimeFormat('en-AU', { ...options, timeZone: 'Australia/Sydney' }).format(new Date()));
    };

    updateTimes();
    const interval = setInterval(updateTimes, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000);
    }
  };

  const instagramPosts = [
    'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop'
  ];

  return (
    <footer className="bg-[#121316] text-[#FAF8F5] pt-20 pb-12 overflow-hidden border-t border-[#8C857B]/20 grain-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Newsletter & Statement Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#8C857B]/20">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase">
              JOURNAL & PRIVILEGE DISPATCHES
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wider leading-tight text-white">
              Elevate Your <span className="italic font-light text-[#E5DFC9]">Artistry</span>
            </h2>
            <p className="text-sm text-[#8C857B] max-w-xl leading-relaxed">
              Subscribe to receive exclusive invitations to masterclasses with visiting international artists, early term enrolments, and private studio hire slots.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#5F6450]/20 border border-[#5F6450] p-6 rounded-2xl flex items-center gap-4 text-[#FAF8F5]"
              >
                <CheckCircle2 className="w-8 h-8 text-[#C5A059] flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-lg">WELCOME TO THE SANCTUARY</h4>
                  <p className="text-xs text-[#8C857B]">Your invitation code has been dispatched to your inbox.</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-4 text-[#8C857B] w-5 h-5" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1A1C20] border border-[#8C857B]/30 rounded-xl pl-12 pr-32 py-3.5 text-sm text-white placeholder-[#8C857B] focus:outline-none focus:border-[#C5A059] transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 bg-[#5F6450] hover:bg-[#C5A059] text-white text-xs font-semibold uppercase tracking-wider px-5 rounded-lg transition-colors"
                  >
                    JOIN
                  </button>
                </div>
                <p className="text-[10px] text-[#8C857B] font-mono">
                  RESPECTING PRIVACY. NO SPAM. UNSUBSCRIBE ANYTIME.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Middle Instagram Feed Showcase Grid */}
        <div className="py-12 border-b border-[#8C857B]/20">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-mono tracking-widest text-[#8C857B] uppercase flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#C5A059]" /> @KINETICSTUDIO.AU ON INSTAGRAM
            </span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-[#E5DFC9] hover:underline flex items-center gap-1"
            >
              VIEW FEED <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {instagramPosts.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer border border-white/5"
              >
                <img
                  src={img}
                  alt={`KINETIC Instagram movement ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#121316]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lower Links & Studio Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-16 border-b border-[#8C857B]/20 text-sm">
          
          {/* Col 1: Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-3xl tracking-[0.2em] font-light uppercase text-white">
              K I N E T I C
            </h3>
            <p className="text-xs text-[#8C857B] leading-relaxed max-w-sm">
              Australia's premier architectural movement sanctuary for Dance, Aerial Silks, Lyra, Pole Artistry, and Soma Sculpt. Crafted for physical excellence and expressive movement.
            </p>

            <div className="flex items-center space-x-6 pt-2 font-mono text-xs text-[#E5DFC9]">
              <div>
                <span className="text-[#8C857B] block text-[10px]">MELBOURNE AEST</span>
                <span>{melbourneTime || '10:00 AM'}</span>
              </div>
              <div>
                <span className="text-[#8C857B] block text-[10px]">SYDNEY AEST</span>
                <span>{sydneyTime || '10:00 AM'}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Melbourne Studio */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-white uppercase tracking-wider">MELBOURNE</h4>
            <p className="text-xs text-[#8C857B] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
              142 Chapel Street, South Yarra VIC 3141
            </p>
            <p className="text-xs text-[#8C857B] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
              +61 (03) 9827 4000
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="text-xs text-[#C5A059] hover:underline pt-1 inline-block"
            >
              Get Studio Directions →
            </button>
          </div>

          {/* Col 3: Sydney Studio */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-white uppercase tracking-wider">SYDNEY</h4>
            <p className="text-xs text-[#8C857B] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
              88 Oxford Street, Paddington NSW 2021
            </p>
            <p className="text-xs text-[#8C857B] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
              +61 (02) 9331 8000
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="text-xs text-[#C5A059] hover:underline pt-1 inline-block"
            >
              Get Studio Directions →
            </button>
          </div>

          {/* Col 4: Directory Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg text-white uppercase tracking-wider">DIRECTORY</h4>
            <ul className="space-y-2 text-xs text-[#8C857B]">
              {['Programs', 'Timetable', 'Studio Hire', 'Memberships', 'Gift Cards', 'Journal'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate(item.toLowerCase().replace(' ', '-'))}
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Demo Tools */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C857B] font-sans gap-4">
          <p>© {new Date().getFullYear()} KINETIC MOVEMENT PTY LTD. ALL RIGHTS RESERVED.</p>

          <div className="flex items-center space-x-6">
            <button onClick={onOpenAdmin} className="text-[#C5A059] hover:underline flex items-center gap-1 font-mono text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" /> ADMIN BACKEND PREVIEW
            </button>
            <button onClick={onOpenSEO} className="text-[#E5DFC9] hover:underline flex items-center gap-1 font-mono text-[11px]">
              <Gauge className="w-3.5 h-3.5" /> SEO SCORES
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
