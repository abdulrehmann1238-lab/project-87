import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Users, DollarSign, Package, Plus } from 'lucide-react';
import { TIMETABLE, PRODUCTS } from '../../data/mockData';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'schedule' | 'inventory' | 'coupons'>('overview');

  if (!isOpen) return null;

  const mockBookings = [
    { id: 'RES-894', customer: 'Sophia Thorne', class: 'Aerial Silks & Hammock', date: 'Today, 09:30 AM', status: 'CONFIRMED', price: '$38 AUD' },
    { id: 'RES-895', customer: 'Liam Hemsworth', class: 'High-Fashion Heels', date: 'Today, 07:00 PM', status: 'CONFIRMED', price: '$34 AUD' },
    { id: 'RES-896', customer: 'Elena Vance', class: 'Sensual Contemporary Pole', date: 'Tomorrow, 05:30 PM', status: 'CONFIRMED', price: '$36 AUD' },
    { id: 'RES-897', customer: 'Chloe Zhang', class: 'Soma Sculpt & Barre', date: 'Tomorrow, 08:00 AM', status: 'CHECKED IN', price: '$30 AUD' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#121316]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#FAF8F5] max-w-5xl w-full rounded-3xl shadow-2xl border border-[#EBE6DD] overflow-hidden my-auto flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-[#121316] text-white p-6 flex justify-between items-center border-b border-[#8C857B]/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059] text-[#121316] flex items-center justify-center font-bold font-serif text-xl">
                K
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block">
                  STUDIO OWNER EXECUTIVE SUITE
                </span>
                <h2 className="font-serif text-2xl uppercase tracking-wider text-white">
                  KINETIC DASHBOARD & ANALYTICS
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#8C857B] hover:text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Bar Tabs */}
          <div className="bg-[#F5F2EC] px-6 border-b border-[#EBE6DD] flex space-x-6 overflow-x-auto text-xs font-mono">
            {[
              { id: 'overview', label: 'OVERVIEW & REVENUE' },
              { id: 'bookings', label: 'BOOKINGS ROSTER' },
              { id: 'schedule', label: 'CLASS SCHEDULE' },
              { id: 'inventory', label: 'MERCH INVENTORY' },
              { id: 'coupons', label: 'PROMO COUPONS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3.5 border-b-2 font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#5F6450] text-[#5F6450]'
                    : 'border-transparent text-[#8C857B] hover:text-[#121316]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-8">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'MONTHLY REVENUE', val: '$68,420 AUD', inc: '+14.2% vs last mo', icon: DollarSign },
                    { label: 'ACTIVE MEMBERS', val: '412 Members', inc: '+28 new this week', icon: Users },
                    { label: 'CLASS OCCUPANCY', val: '89.4%', inc: 'Optimal Studio Utilization', icon: TrendingUp },
                    { label: 'MERCH SALES', val: '$12,890 AUD', inc: 'Top seller: Grip Liquid', icon: Package },
                  ].map((m, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-[#EBE6DD] shadow-sm space-y-2">
                      <div className="flex justify-between items-center text-[#8C857B]">
                        <span className="text-[10px] font-mono tracking-widest uppercase">{m.label}</span>
                        <m.icon className="w-4 h-4 text-[#C5A059]" />
                      </div>
                      <h4 className="font-serif text-2xl font-bold text-[#121316]">{m.val}</h4>
                      <p className="text-xs text-[#5F6450] font-mono">{m.inc}</p>
                    </div>
                  ))}
                </div>

                {/* Revenue Bar Visualizer */}
                <div className="bg-white p-6 rounded-2xl border border-[#EBE6DD] shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-serif text-xl text-[#121316]">WEEKLY REVENUE BREAKDOWN</h3>
                    <span className="text-xs font-mono text-[#8C857B]">Melbourne & Sydney Studios</span>
                  </div>

                  <div className="h-40 flex items-end gap-3 pt-6 pb-2 border-b border-[#EBE6DD]">
                    {[45, 62, 58, 79, 92, 100, 85].map((val, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div
                          className="w-full bg-[#5F6450] hover:bg-[#C5A059] rounded-t-lg transition-all"
                          style={{ height: `${val}%` }}
                        ></div>
                        <span className="text-[10px] font-mono text-[#8C857B]">
                          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BOOKINGS ROSTER TAB */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-[#121316]">LIVE ATTENDEE ROSTER</h3>
                  <button className="text-xs text-[#5F6450] border border-[#5F6450] px-3 py-1.5 rounded-full font-mono">
                    EXPORT CSV →
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-[#EBE6DD] overflow-hidden">
                  <table className="w-full text-left text-xs font-sans">
                    <thead className="bg-[#F5F2EC] text-[#8C857B] font-mono uppercase border-b border-[#EBE6DD]">
                      <tr>
                        <th className="p-4">REF ID</th>
                        <th className="p-4">MEMBER NAME</th>
                        <th className="p-4">CLASS PROGRAM</th>
                        <th className="p-4">DATE & TIME</th>
                        <th className="p-4">STATUS</th>
                        <th className="p-4">AMOUNT</th>
                        <th className="p-4">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBE6DD] text-[#121316]">
                      {mockBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-[#FAF8F5]">
                          <td className="p-4 font-mono text-[#8C857B]">{b.id}</td>
                          <td className="p-4 font-bold">{b.customer}</td>
                          <td className="p-4">{b.class}</td>
                          <td className="p-4 text-[#8C857B]">{b.date}</td>
                          <td className="p-4">
                            <span className="bg-[#5F6450]/10 text-[#5F6450] px-2 py-0.5 rounded-full font-mono text-[10px] font-bold">
                              {b.status}
                            </span>
                          </td>
                          <td className="p-4 font-mono">{b.price}</td>
                          <td className="p-4">
                            <button
                              onClick={() => alert(`Refund simulated for booking ${b.id}`)}
                              className="text-xs text-red-600 hover:underline font-mono"
                            >
                              REFUND
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SCHEDULE TAB */}
            {activeTab === 'schedule' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-[#121316]">STUDIO CLASS SCHEDULE</h3>
                  <button onClick={() => alert('New slot added to timetable!')} className="bg-[#5F6450] text-white text-xs px-4 py-2 rounded-full flex items-center gap-1 font-semibold">
                    <Plus className="w-4 h-4" /> ADD NEW CLASS SLOT
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TIMETABLE.map((slot) => (
                    <div key={slot.id} className="bg-white p-4 rounded-2xl border border-[#EBE6DD] flex justify-between items-center">
                      <div>
                        <span className="text-[10px] font-mono text-[#5F6450] uppercase font-bold">{slot.day} • {slot.time}</span>
                        <h4 className="font-serif text-base text-[#121316] font-bold">{slot.programTitle}</h4>
                        <p className="text-xs text-[#8C857B]">Instructor: {slot.instructorName}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono text-[#8C857B] block">{slot.bookedCount}/{slot.capacity} Booked</span>
                        <span className="font-mono font-bold text-[#121316]">${slot.price} AUD</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INVENTORY TAB */}
            {activeTab === 'inventory' && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-[#121316]">SHOP MERCHANDISE STOCK</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PRODUCTS.map((prod) => (
                    <div key={prod.id} className="bg-white p-4 rounded-2xl border border-[#EBE6DD] flex items-center gap-4">
                      <img src={prod.image} alt={prod.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-serif text-base text-[#121316] font-semibold">{prod.name}</h4>
                        <p className="text-xs text-[#8C857B]">${prod.price} AUD • Stock: 42 units</p>
                        <span className="text-[10px] bg-[#5F6450]/10 text-[#5F6450] px-2 py-0.5 rounded-full font-mono">
                          IN STOCK
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* COUPONS TAB */}
            {activeTab === 'coupons' && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-[#121316]">ACTIVE PROMO COUPONS</h3>
                <div className="bg-white p-6 rounded-2xl border border-[#EBE6DD] space-y-4">
                  <div className="flex justify-between items-center border-b border-[#EBE6DD] pb-4">
                    <div>
                      <span className="font-mono text-lg font-bold text-[#5F6450]">KINETIC10</span>
                      <p className="text-xs text-[#8C857B]">10% off entire order for news subscribers</p>
                    </div>
                    <span className="text-xs font-mono bg-[#5F6450]/10 text-[#5F6450] px-3 py-1 rounded-full font-bold">
                      ACTIVE (142 uses)
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
