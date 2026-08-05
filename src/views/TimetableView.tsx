import React, { useState } from 'react';
import { TIMETABLE } from '../data/mockData';

interface TimetableViewProps {
  onOpenBooking: (slot?: any) => void;
}

export const TimetableView: React.FC<TimetableViewProps> = ({ onOpenBooking }) => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const filteredSlots = TIMETABLE.filter(s => {
    const matchDay = s.day === selectedDay;
    const matchLoc = selectedLocation === 'all' || s.location.includes(selectedLocation);
    return matchDay && matchLoc;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          LIVE STUDIO CALENDAR
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          WEEKLY TIMETABLE
        </h1>
        <p className="text-sm text-[#4A5568]">
          Reserve your station in advance. Class sizes are strictly limited to maintain individual coaching ratios.
        </p>

        {/* Location Selector */}
        <div className="flex justify-center gap-4 pt-2">
          {['all', 'Melbourne', 'Sydney'].map((loc) => (
            <button
              key={loc}
              onClick={() => setSelectedLocation(loc)}
              className={`text-xs font-mono uppercase px-4 py-2 rounded-full border ${
                selectedLocation === loc
                  ? 'bg-[#121316] text-white border-[#121316]'
                  : 'bg-white text-[#8C857B] border-[#EBE6DD]'
              }`}
            >
              {loc === 'all' ? 'All Locations' : `${loc} Studio`}
            </button>
          ))}
        </div>
      </div>

      {/* Day Selector Bar */}
      <div className="flex space-x-2 border-b border-[#EBE6DD] overflow-x-auto pb-4 text-xs font-mono">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-6 py-3 rounded-2xl transition-colors font-bold uppercase ${
              selectedDay === day
                ? 'bg-[#5F6450] text-white'
                : 'bg-white border border-[#EBE6DD] text-[#8C857B] hover:text-[#121316]'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Slots List */}
      <div className="space-y-4">
        {filteredSlots.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-3xl border border-[#EBE6DD] space-y-2">
            <p className="font-serif text-xl text-[#121316]">NO CLASSES SCHEDULED FOR THIS DAY</p>
            <p className="text-xs text-[#8C857B]">Please select another day or switch studio location filters.</p>
          </div>
        ) : (
          filteredSlots.map((slot) => (
            <div
              key={slot.id}
              className="bg-white p-6 rounded-3xl border border-[#EBE6DD] luxury-card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img src={slot.instructorImage} alt={slot.instructorName} className="w-14 h-14 rounded-full object-cover border border-[#EBE6DD]" />
                <div>
                  <span className="text-xs font-mono font-bold text-[#5F6450] uppercase">{slot.time} ({slot.duration})</span>
                  <h3 className="font-serif text-2xl font-bold text-[#121316]">{slot.programTitle}</h3>
                  <p className="text-xs text-[#8C857B]">With {slot.instructorName} • {slot.studioName}</p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-6">
                <div className="text-left md:text-right">
                  <span className="text-xs font-mono text-[#8C857B] block">{slot.capacity - slot.bookedCount} SPOTS LEFT</span>
                  <span className="font-serif text-xl font-bold text-[#121316]">${slot.price} AUD</span>
                </div>
                <button
                  onClick={() => onOpenBooking(slot)}
                  className="bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest px-6 py-3 rounded-full font-semibold"
                >
                  BOOK SESSION
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
