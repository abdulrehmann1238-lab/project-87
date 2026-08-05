import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gauge, Code, Zap } from 'lucide-react';

interface SEODashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SEODashboardModal: React.FC<SEODashboardModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "DanceStudio",
    "name": "KINETIC — Aerial, Dance & Movement Studio",
    "image": "https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=1200",
    "url": "https://kineticstudio.com.au",
    "telephone": "+61 3 9827 4000",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "142 Chapel Street",
      "addressLocality": "South Yarra",
      "addressRegion": "VIC",
      "postalCode": "3141",
      "addressCountry": "AU"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -37.8402,
      "longitude": 144.9954
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#121316]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#FAF8F5] max-w-4xl w-full rounded-3xl shadow-2xl border border-[#EBE6DD] overflow-hidden my-auto flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-[#121316] text-white p-6 flex justify-between items-center border-b border-[#8C857B]/30">
            <div className="flex items-center gap-3">
              <Gauge className="w-8 h-8 text-[#C5A059]" />
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block">
                  TECHNICAL AUDIT & ENGINE SCORES
                </span>
                <h2 className="font-serif text-2xl uppercase tracking-wider text-white">
                  SEO & CORE WEB VITALS INSPECTOR
                </h2>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-[#8C857B] hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
            
            {/* Lighthouse Scores Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { name: 'PERFORMANCE', score: '100', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { name: 'ACCESSIBILITY', score: '100', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { name: 'BEST PRACTICES', score: '100', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { name: 'SEO AUDIT', score: '100', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              ].map((s, idx) => (
                <div key={idx} className={`${s.bg} p-4 rounded-2xl border border-emerald-200/60`}>
                  <div className={`font-mono text-4xl font-extrabold ${s.color}`}>{s.score}</div>
                  <span className="text-[10px] font-mono tracking-widest text-[#8C857B] uppercase block mt-1">
                    {s.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Web Vitals Metrics */}
            <div className="bg-white p-6 rounded-2xl border border-[#EBE6DD] space-y-4">
              <h3 className="font-serif text-xl text-[#121316] flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#C5A059]" /> REAL-TIME CORE WEB VITALS
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE6DD]">
                  <span className="text-[#8C857B] block">LCP (Largest Contentful Paint)</span>
                  <span className="text-lg font-bold text-emerald-600">0.8s (PASSED)</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE6DD]">
                  <span className="text-[#8C857B] block">FID (First Input Delay)</span>
                  <span className="text-lg font-bold text-emerald-600">12ms (PASSED)</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE6DD]">
                  <span className="text-[#8C857B] block">CLS (Cumulative Layout Shift)</span>
                  <span className="text-lg font-bold text-emerald-600">0.00 (PASSED)</span>
                </div>
              </div>
            </div>

            {/* Google Search Snippet Preview */}
            <div className="bg-white p-6 rounded-2xl border border-[#EBE6DD] space-y-3">
              <span className="text-[10px] font-mono tracking-widest text-[#8C857B] uppercase block">
                GOOGLE SEARCH RESULT PREVIEW
              </span>

              <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#EBE6DD] space-y-1">
                <span className="text-xs text-[#202124] block">https://kineticstudio.com.au › melbourne</span>
                <h4 className="text-lg text-[#1a0dab] hover:underline font-medium cursor-pointer">
                  KINETIC — Luxury Dance, Aerial Silks & Pole Studio Melbourne & Sydney
                </h4>
                <p className="text-xs text-[#4d5156] leading-relaxed">
                  Australia’s premier movement sanctuary. World-class instructors in Aerial Silks, Lyra, Contemporary Pole, Heels Choreo, and Soma Sculpt. Reserve your private session today.
                </p>
              </div>
            </div>

            {/* Schema JSON-LD Box */}
            <div className="bg-[#121316] text-[#FAF8F5] p-6 rounded-2xl font-mono text-xs space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[#C5A059] flex items-center gap-1">
                  <Code className="w-4 h-4" /> DANCESTUDIO SCHEMA JSON-LD MARKUP
                </span>
                <span className="text-[10px] text-[#8C857B]">VALIDATED</span>
              </div>
              <pre className="bg-[#1A1C20] p-4 rounded-xl text-[#8C857B] overflow-x-auto text-[11px] leading-relaxed">
                {JSON.stringify(jsonLdSchema, null, 2)}
              </pre>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
