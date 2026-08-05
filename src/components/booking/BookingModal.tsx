import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, MapPin, CheckCircle2, CreditCard, ShieldCheck, Download } from 'lucide-react';
import { PROGRAMS, TIMETABLE } from '../../data/mockData';
import type { TimetableSlot } from '../../types/studio';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedSlot?: TimetableSlot | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, preSelectedSlot }) => {
  const [step, setStep] = useState<number>(preSelectedSlot ? 3 : 1);
  const [selectedSlot, setSelectedSlot] = useState<TimetableSlot>(
    preSelectedSlot || TIMETABLE[0]
  );
  const [passType, setPassType] = useState<'single' | 'pack5' | 'vip'>('single');
  const [formData, setFormData] = useState({
    name: 'Sophia Thorne',
    email: 'sophia.thorne@luxury.au',
    phone: '+61 412 890 345',
    experience: 'Intermediate (2 years dance background)'
  });
  
  // Payment State
  const cardNumber = '4242 •••• •••• 4242';
  const cardExpiry = '08/28';
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  if (!isOpen) return null;

  const calculateTotal = () => {
    if (passType === 'single') return selectedSlot.price;
    if (passType === 'pack5') return 165;
    if (passType === 'vip') return 85;
    return selectedSlot.price;
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const randomRef = 'KIN-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(randomRef);
      setStep(5); // Success Step

      // Trigger Luxury Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C5A059', '#5F6450', '#FAF8F5']
        });
      } catch (err) {
        // Fallback
      }
    }, 1800);
  };

  const handleDownloadCalendar = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//KINETIC Studio Australia//EN
BEGIN:VEVENT
SUMMARY:KINETIC Class: ${selectedSlot.programTitle}
DESCRIPTION:Instructor: ${selectedSlot.instructorName}\\nLocation: ${selectedSlot.location} (${selectedSlot.studioName})
LOCATION:${selectedSlot.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `KINETIC_${selectedSlot.programTitle.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#121316]/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#FAF8F5] max-w-3xl w-full rounded-3xl shadow-2xl border border-[#EBE6DD] overflow-hidden my-auto relative"
        >
          {/* Header Bar */}
          <div className="bg-[#121316] text-[#FAF8F5] p-6 flex justify-between items-center border-b border-[#8C857B]/30">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block">
                RESERVATION PORTAL
              </span>
              <h2 className="font-serif text-2xl uppercase tracking-wider">
                {step === 5 ? 'RESERVATION CONFIRMED' : 'RESERVE MOVEMENT SESSION'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#8C857B] hover:text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Stepper Progress Header (Steps 1 to 4) */}
          {step < 5 && (
            <div className="bg-[#F5F2EC] px-6 py-3 border-b border-[#EBE6DD] flex items-center justify-between text-xs font-mono text-[#8C857B]">
              {['1. Class', '2. Schedule', '3. Pass', '4. Details & Pay'].map((label, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-1.5 ${
                    step === idx + 1 ? 'text-[#5F6450] font-bold' : step > idx + 1 ? 'text-[#121316]' : ''
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    step === idx + 1 ? 'bg-[#5F6450] text-white' : 'bg-[#EBE6DD]'
                  }`}>
                    {idx + 1}
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Modal Body */}
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">

            {/* STEP 1: Select Discipline/Class */}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-[#121316] uppercase tracking-wide">
                  Select Movement Program
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROGRAMS.map((prog) => (
                    <motion.div
                      key={prog.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => {
                        const matchedSlot = TIMETABLE.find(s => s.programId === prog.id) || TIMETABLE[0];
                        setSelectedSlot(matchedSlot);
                        setStep(2);
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex gap-4 items-center ${
                        selectedSlot.programId === prog.id
                          ? 'border-[#5F6450] bg-white shadow-md'
                          : 'border-[#EBE6DD] bg-[#F5F2EC] hover:bg-white'
                      }`}
                    >
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#5F6450] uppercase block">
                          {prog.discipline} • {prog.level}
                        </span>
                        <h4 className="font-serif text-lg text-[#121316] font-semibold">
                          {prog.title}
                        </h4>
                        <p className="text-xs text-[#8C857B]">{prog.duration} • ${prog.price}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: Select Date/Time Schedule Slot */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-[#121316] uppercase tracking-wide">
                    Select Class Time Slot
                  </h3>
                  <button onClick={() => setStep(1)} className="text-xs text-[#5F6450] underline">
                    ← Change Program
                  </button>
                </div>

                <div className="space-y-3">
                  {TIMETABLE.map((slot) => (
                    <div
                      key={slot.id}
                      onClick={() => {
                        setSelectedSlot(slot);
                        setStep(3);
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                        selectedSlot.id === slot.id
                          ? 'border-[#5F6450] bg-white shadow-md'
                          : 'border-[#EBE6DD] bg-[#F5F2EC] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={slot.instructorImage}
                          alt={slot.instructorName}
                          className="w-12 h-12 rounded-full object-cover border border-[#EBE6DD]"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-[#121316]">{slot.day}, {slot.time}</span>
                            <span className="text-[10px] bg-[#5F6450]/10 text-[#5F6450] px-2 py-0.5 rounded-full font-mono">
                              {slot.duration}
                            </span>
                          </div>
                          <p className="text-xs text-[#8C857B]">{slot.programTitle} with {slot.instructorName}</p>
                          <p className="text-[11px] text-[#5F6450] flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3" /> {slot.location} — {slot.studioName}
                          </p>
                        </div>
                      </div>

                      <div className="text-right flex items-center justify-between sm:justify-end w-full sm:w-auto">
                        <span className="text-xs font-mono text-[#8C857B] block">
                          {slot.capacity - slot.bookedCount} spots left
                        </span>
                        <span className="font-serif text-lg font-bold text-[#121316] ml-4">
                          ${slot.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Select Pass Package */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-[#121316] uppercase tracking-wide">
                    Select Access Pass
                  </h3>
                  <button onClick={() => setStep(2)} className="text-xs text-[#5F6450] underline">
                    ← Change Schedule
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      id: 'single',
                      title: 'Casual Drop-in',
                      price: `$${selectedSlot.price}`,
                      desc: 'Valid for selected session',
                      tag: 'Flexible'
                    },
                    {
                      id: 'pack5',
                      title: '5-Class Movement Pass',
                      price: '$165',
                      desc: 'Save $25 • Valid 60 days',
                      tag: 'Best Value'
                    },
                    {
                      id: 'vip',
                      title: 'Unlimited VIP Pass',
                      price: '$85/wk',
                      desc: 'Unlimited Aerial, Dance & Sculpt',
                      tag: 'Membership'
                    }
                  ].map((pass) => (
                    <div
                      key={pass.id}
                      onClick={() => setPassType(pass.id as any)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                        passType === pass.id
                          ? 'border-[#5F6450] bg-white shadow-lg ring-2 ring-[#5F6450]/20'
                          : 'border-[#EBE6DD] bg-[#F5F2EC] hover:bg-white'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block font-semibold">
                          {pass.tag}
                        </span>
                        <h4 className="font-serif text-lg text-[#121316] font-bold mt-1">
                          {pass.title}
                        </h4>
                        <p className="text-2xl font-bold text-[#121316] my-2">{pass.price}</p>
                        <p className="text-xs text-[#8C857B]">{pass.desc}</p>
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#5F6450]">
                        <CheckCircle2 className={`w-4 h-4 ${passType === pass.id ? 'opacity-100' : 'opacity-30'}`} />
                        <span>{passType === pass.id ? 'SELECTED' : 'SELECT'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(4)}
                    className="bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest px-8 py-3.5 rounded-full font-semibold transition-colors"
                  >
                    CONTINUE TO PAYMENT →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Personal Details & Fake Stripe Payment */}
            {step === 4 && (
              <form onSubmit={handleProcessPayment} className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-[#121316] uppercase tracking-wide">
                    Attendee Details & Payment
                  </h3>
                  <button type="button" onClick={() => setStep(3)} className="text-xs text-[#5F6450] underline">
                    ← Back to Pass
                  </button>
                </div>

                {/* Summary Box */}
                <div className="bg-[#F5F2EC] p-4 rounded-2xl border border-[#EBE6DD] flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-[#121316] block">{selectedSlot.programTitle}</span>
                    <span className="text-[#8C857B]">
                      {selectedSlot.day}, {selectedSlot.time} • {selectedSlot.instructorName}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-base font-bold text-[#121316]">
                      ${calculateTotal()} AUD
                    </span>
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono tracking-widest text-[#8C857B] uppercase block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-[#EBE6DD] rounded-xl px-4 py-2.5 text-sm text-[#121316] focus:outline-none focus:border-[#5F6450]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono tracking-widest text-[#8C857B] uppercase block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#EBE6DD] rounded-xl px-4 py-2.5 text-sm text-[#121316] focus:outline-none focus:border-[#5F6450]"
                    />
                  </div>
                </div>

                {/* Fake Credit Card Preview Card */}
                <div className="bg-gradient-to-br from-[#121316] to-[#2B2D33] text-white p-6 rounded-2xl shadow-xl space-y-4 relative overflow-hidden">
                  <div className="flex justify-between items-center">
                    <span className="font-serif text-lg tracking-widest text-[#C5A059]">KINETIC CARD</span>
                    <CreditCard className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div className="font-mono text-lg tracking-widest py-2">
                    {cardNumber}
                  </div>
                  <div className="flex justify-between text-xs font-mono text-[#8C857B]">
                    <div>
                      <span className="block text-[9px] uppercase">CARDHOLDER</span>
                      <span className="text-white">{formData.name.toUpperCase()}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase">EXPIRES</span>
                      <span className="text-white">{cardExpiry}</span>
                    </div>
                  </div>
                </div>

                {/* Submit Payment CTA */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-[#5F6450] hover:bg-[#121316] text-white text-xs uppercase tracking-widest py-4 rounded-full font-bold transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2 font-mono">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      PROCESSING RESERVATION...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                      PAY ${calculateTotal()} AUD & CONFIRM RESERVATION
                    </span>
                  )}
                </button>
              </form>
            )}

            {/* STEP 5: Success Receipt Modal */}
            {step === 5 && (
              <div className="text-center space-y-6 py-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                  className="w-20 h-20 bg-[#5F6450]/10 text-[#5F6450] rounded-full flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>

                <div>
                  <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block font-semibold">
                    RESERVATION CODE: {bookingRef}
                  </span>
                  <h3 className="font-serif text-3xl text-[#121316] uppercase font-bold mt-1">
                    YOU ARE BOOKED IN
                  </h3>
                  <p className="text-xs text-[#8C857B] max-w-md mx-auto mt-2">
                    A luxury confirmation receipt and studio entry code have been dispatched to <span className="text-[#121316] font-semibold">{formData.email}</span>.
                  </p>
                </div>

                {/* Details Summary Card */}
                <div className="bg-[#F5F2EC] p-6 rounded-2xl border border-[#EBE6DD] max-w-md mx-auto text-left text-xs space-y-3 font-sans">
                  <div className="flex justify-between border-b border-[#EBE6DD] pb-2">
                    <span className="text-[#8C857B]">Class:</span>
                    <span className="font-semibold text-[#121316]">{selectedSlot.programTitle}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#EBE6DD] pb-2">
                    <span className="text-[#8C857B]">Instructor:</span>
                    <span className="font-semibold text-[#121316]">{selectedSlot.instructorName}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#EBE6DD] pb-2">
                    <span className="text-[#8C857B]">Time & Location:</span>
                    <span className="font-semibold text-[#121316]">{selectedSlot.day}, {selectedSlot.time} ({selectedSlot.location})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8C857B]">Amount Paid:</span>
                    <span className="font-mono font-bold text-[#5F6450]">${calculateTotal()} AUD</span>
                  </div>
                </div>

                {/* Actions: Add to iCal */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <button
                    onClick={handleDownloadCalendar}
                    className="bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest px-6 py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4 text-[#C5A059]" />
                    ADD TO APPLE / GOOGLE CALENDAR (.ICS)
                  </button>
                  <button
                    onClick={onClose}
                    className="border border-[#121316] hover:bg-[#121316] hover:text-white text-[#121316] text-xs uppercase tracking-widest px-6 py-3 rounded-full font-semibold transition-colors"
                  >
                    CLOSE PORTAL
                  </button>
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
