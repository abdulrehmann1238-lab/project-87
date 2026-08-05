import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Calendar, CheckCircle2, ChevronDown, Sparkles, Award, Shield } from 'lucide-react';
import { PROGRAMS, INSTRUCTORS, TIMETABLE, STUDIO_SPACES, TESTIMONIALS } from '../data/mockData';
import type { DisciplineType, TimetableSlot } from '../types/studio';

interface HomeViewProps {
  onNavigate: (view: string, params?: any) => void;
  onOpenBooking: (slot?: TimetableSlot) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenBooking }) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineType>('aerial');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const filteredPrograms = PROGRAMS.filter((p) => p.discipline === selectedDiscipline);

  const faqs = [
    {
      q: 'Do I need prior aerial or dance experience before attending?',
      a: 'Not at all. Over 60% of our new members enter with zero prior dance or aerial training. Our "Foundations" classes are specifically structured with low-rigging points and step-by-step progress tracking.'
    },
    {
      q: 'What should I wear to my first Aerial Silks or Pole class?',
      a: 'For Aerial Silks, we recommend fitted leggings and a fitted long-sleeve or tank top without zippers or studs. For Pole classes, shorts are recommended for skin grip, along with optional knee pads.'
    },
    {
      q: 'Where are your Australian studios located?',
      a: 'We operate two architectural flagship sanctuaries: South Yarra in Melbourne (142 Chapel St) and Paddington in Sydney (88 Oxford St). Both feature load-tested steel trussing and sprung dance floors.'
    },
    {
      q: 'How do casual passes and memberships work?',
      a: 'You can book individual casual drop-in sessions ($30-$38 AUD) or choose an Unlimited VIP Movement Pass ($85 AUD/wk) for priority class booking and masterclass discounts.'
    }
  ];

  return (
    <div className="space-y-24 sm:space-y-36 pb-24">
      
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-[40px] sm:rounded-b-[60px] bg-[#FAF8F5]">
        {/* Editorial Background Image with Soft Ambient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=2000&auto=format&fit=crop"
            alt="KINETIC Aerial & Dance Sanctuary"
            className="w-full h-full object-cover opacity-25 filter grayscale contrast-125 scale-105 transform transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/80 via-[#FAF8F5]/40 to-[#FAF8F5]" />
        </div>

        <div className="max-w-5xl mx-auto text-center z-10 relative space-y-8 pt-12">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#EBE6DD] text-xs font-mono tracking-widest text-[#5F6450] uppercase shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>MELBOURNE & SYDNEY SANCTUARIES</span>
          </motion.div>

          {/* Main Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-wider font-light text-[#121316] leading-[0.95]"
          >
            WHERE MOTION <br />
            <span className="italic font-normal text-[#5F6450]">BECOMES ART</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-[#4A5568] max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Australia's premier architectural sanctuary for Aerial Silks, Contemporary Pole Artistry, Commercial Heels, and Soma Sculpt conditioning.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto bg-[#121316] hover:bg-[#5F6450] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded-full transition-colors shadow-lg flex items-center justify-center gap-3"
            >
              <Calendar className="w-4 h-4 text-[#C5A059]" />
              <span>RESERVE SESSION</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate('programs')}
              className="w-full sm:w-auto bg-white/90 hover:bg-white text-[#121316] border border-[#EBE6DD] text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded-full transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>EXPLORE DISCIPLINES</span>
              <ArrowRight className="w-4 h-4 text-[#5F6450]" />
            </motion.button>
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto text-center text-xs font-mono text-[#8C857B] border-t border-[#EBE6DD]/60"
          >
            <div>
              <span className="block text-lg font-serif font-bold text-[#121316]">7.8 METERS</span>
              <span>OVERHEAD STEEL RIGGING</span>
            </div>
            <div>
              <span className="block text-lg font-serif font-bold text-[#121316]">100% SPRUNG</span>
              <span>HARLEQUIN WOOD FLOORS</span>
            </div>
            <div>
              <span className="block text-lg font-serif font-bold text-[#121316]">45MM BRASS</span>
              <span>DUAL MODE POLE VAULT</span>
            </div>
            <div>
              <span className="block text-lg font-serif font-bold text-[#121316]">4.9 ★★★★★</span>
              <span>OVER 500+ VERIFIED REVIEWS</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: EDITORIAL MANIFESTO / INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
              THE KINETIC PHILOSOPHY
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wider text-[#121316] leading-tight">
              REDEFINING PHYSICAL <br />
              <span className="italic font-light text-[#5F6450]">EXPRESSION</span>
            </h2>
            <p className="text-base text-[#4A5568] leading-relaxed">
              Founded in 2021, KINETIC was built on a singular conviction: that physical fitness should be an artistic sanctuary rather than a tedious chore. We combine classical circus flight, contemporary dance artistry, and biomechanical precision inside soundproofed, light-filled architectural halls.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-sans">
              <div className="p-4 bg-white rounded-2xl border border-[#EBE6DD] space-y-1">
                <Shield className="w-5 h-5 text-[#5F6450]" />
                <h4 className="font-serif text-base font-bold text-[#121316]">Biomechanics First</h4>
                <p className="text-[#8C857B]">Every move is coached with anatomical precision to build sustainable joint integrity.</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-[#EBE6DD] space-y-1">
                <Award className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif text-base font-bold text-[#121316]">Elite Master Faculty</h4>
                <p className="text-[#8C857B]">Coaches comprise former Cirque du Soleil soloists and international champions.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="text-xs font-semibold tracking-widest text-[#121316] uppercase border-b-2 border-[#121316] pb-1 hover:text-[#5F6450] hover:border-[#5F6450] transition-colors"
              >
                READ OUR FULL STORY & ARCHITECTURE →
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1200&auto=format&fit=crop"
                alt="Aerial Silks Movement Art"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A059]">MELBOURNE STUDIO B</span>
                <p className="font-serif text-xl font-light">Aerial Silks Flight Sequence with Elena Vostrova</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED PROGRAMS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
              CURATED DISCIPLINES
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#121316]">
              OUR SIGNATURE PROGRAMS
            </h2>
          </div>

          {/* Discipline Selector Tabs */}
          <div className="flex flex-wrap gap-2 bg-[#F5F2EC] p-1.5 rounded-full border border-[#EBE6DD]">
            {[
              { id: 'aerial', label: 'Aerial Silks & Lyra' },
              { id: 'pole', label: 'Contemporary Pole' },
              { id: 'dance', label: 'Heels & Commercial' },
              { id: 'fitness', label: 'Soma Sculpt' },
              { id: 'kids', label: 'Youth Academy' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedDiscipline(tab.id as DisciplineType)}
                className={`text-xs font-medium uppercase tracking-wider px-5 py-2.5 rounded-full transition-all ${
                  selectedDiscipline === tab.id
                    ? 'bg-[#121316] text-[#FAF8F5] shadow-sm'
                    : 'text-[#8C857B] hover:text-[#121316]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog) => (
            <motion.div
              key={prog.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden border border-[#EBE6DD] luxury-card-shadow luxury-card-hover group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#5F6450] font-semibold">
                    {prog.level}
                  </div>
                  <div className="absolute top-4 right-4 bg-[#121316]/80 text-white px-3 py-1 rounded-full text-xs font-mono font-bold">
                    ${prog.price} AUD
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[10px] font-mono text-[#8C857B] uppercase tracking-widest block">
                    DURATION: {prog.duration}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#121316]">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-[#8C857B] leading-relaxed">
                    {prog.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex gap-3">
                <button
                  onClick={() => onOpenBooking(TIMETABLE.find(s => s.programId === prog.id))}
                  className="flex-1 bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-3 rounded-full font-semibold transition-colors text-center"
                >
                  BOOK CLASS
                </button>
                <button
                  onClick={() => onNavigate('program-detail', { id: prog.id })}
                  className="px-4 border border-[#EBE6DD] hover:bg-[#F5F2EC] text-[#121316] rounded-full text-xs font-mono"
                  title="View Program Details"
                >
                  →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: LIVE INTERACTIVE TIMETABLE WIDGET */}
      <section className="bg-[#F5F2EC] py-20 border-y border-[#EBE6DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono tracking-[0.25em] text-[#5F6450] uppercase font-semibold">
                WEEKLY SCHEDULE
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#121316]">
                LIVE CLASS TIMETABLE
              </h2>
            </div>
            <button
              onClick={() => onNavigate('timetable')}
              className="text-xs font-semibold tracking-widest text-[#121316] uppercase border-b border-[#121316] pb-1 hover:text-[#5F6450] self-start md:self-auto"
            >
              VIEW FULL WEEKLY CALENDAR →
            </button>
          </div>

          {/* Timetable List Table */}
          <div className="bg-white rounded-3xl border border-[#EBE6DD] shadow-sm overflow-hidden divide-y divide-[#EBE6DD]">
            {TIMETABLE.slice(0, 5).map((slot) => (
              <div
                key={slot.id}
                className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={slot.instructorImage}
                    alt={slot.instructorName}
                    className="w-14 h-14 rounded-full object-cover border border-[#EBE6DD]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#5F6450] uppercase">
                        {slot.day} • {slot.time}
                      </span>
                      <span className="text-[10px] bg-[#5F6450]/10 text-[#5F6450] px-2 py-0.5 rounded-full font-mono">
                        {slot.location}
                      </span>
                    </div>
                    <h4 className="font-serif text-xl font-bold text-[#121316] mt-0.5">
                      {slot.programTitle}
                    </h4>
                    <p className="text-xs text-[#8C857B]">
                      With {slot.instructorName} in {slot.studioName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-6">
                  <div className="text-left md:text-right">
                    <span className="text-xs font-mono text-[#8C857B] block">
                      {slot.capacity - slot.bookedCount} SPOTS REMAINING
                    </span>
                    <span className="font-serif font-bold text-lg text-[#121316]">
                      ${slot.price} AUD
                    </span>
                  </div>
                  <button
                    onClick={() => onOpenBooking(slot)}
                    className="bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest px-6 py-3 rounded-full font-semibold transition-colors"
                  >
                    SELECT SLOT
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INSTRUCTOR ROSTER SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
            MASTER FACULTY
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#121316]">
            GUIDED BY WORLD-CLASS ARTISTS
          </h2>
          <p className="text-xs text-[#8C857B] leading-relaxed">
            Our faculty brings elite experience from Cirque du Soleil, Australian Fashion Week, and national dance championships.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {INSTRUCTORS.map((ins) => (
            <motion.div
              key={ins.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-[#EBE6DD] luxury-card-shadow flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={ins.image}
                    alt={ins.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-mono text-[#C5A059] uppercase tracking-widest block">
                      {ins.experience}
                    </span>
                    <h3 className="font-serif text-xl font-bold">{ins.name}</h3>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#5F6450] font-semibold">{ins.title}</p>
                  <p className="text-xs text-[#8C857B] leading-relaxed">{ins.bio}</p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <span className="text-[10px] font-mono text-[#8C857B] block">SPECIALTIES:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {ins.specialties.map((s, idx) => (
                    <span key={idx} className="text-[9px] bg-[#F5F2EC] text-[#121316] px-2 py-0.5 rounded-full font-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 6: ARCHITECTURAL STUDIO TOUR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
              SANCTUARY SPACES
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#121316]">
              ARCHITECTURAL HARMONY
            </h2>
          </div>
          <button
            onClick={() => onNavigate('studio-hire')}
            className="text-xs font-semibold tracking-widest text-[#121316] uppercase border-b border-[#121316] pb-1 hover:text-[#5F6450]"
          >
            EXPLORE STUDIO HIRE & RATES →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {STUDIO_SPACES.map((space) => (
            <div
              key={space.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EBE6DD] luxury-card-shadow flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] relative overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-mono font-bold">
                    ${space.hourlyRate} AUD/HR
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[10px] font-mono text-[#5F6450] uppercase tracking-widest block font-bold">
                    CAPACITY: {space.capacity} • CEILING: {space.height}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#121316]">
                    {space.name}
                  </h3>
                  <p className="text-xs text-[#8C857B]">
                    {space.tagline}
                  </p>

                  <ul className="space-y-1.5 pt-2 text-xs text-[#4A5568]">
                    {space.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5F6450] flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => onNavigate('studio-hire')}
                  className="w-full border border-[#121316] hover:bg-[#121316] hover:text-white text-[#121316] text-xs uppercase tracking-widest py-3 rounded-full font-semibold transition-colors"
                >
                  INQUIRE FOR HIRE
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: CLIENT TESTIMONIAL CAROUSEL */}
      <section className="bg-[#121316] text-white py-24 rounded-3xl mx-4 sm:mx-6 lg:mx-8 grain-overlay">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-8">
          <span className="text-xs font-mono tracking-[0.3em] text-[#C5A059] uppercase">
            VERIFIED CLIENT REFLECTIONS
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-[#1A1C20] p-6 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex text-[#C5A059] gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C5A059]" />
                    ))}
                  </div>
                  <p className="text-xs text-[#8C857B] italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white">{t.name}</h4>
                    <span className="text-[10px] text-[#8C857B] font-mono block">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ ACCORDIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-4xl uppercase tracking-wider text-[#121316]">
            EVERYTHING YOU NEED TO KNOW
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#EBE6DD] overflow-hidden"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center font-serif text-xl text-[#121316] font-semibold focus:outline-none"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#5F6450] transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-6 text-xs text-[#4A5568] leading-relaxed border-t border-[#EBE6DD]/50 pt-4 font-sans">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
