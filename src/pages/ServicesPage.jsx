import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  X, 
  Send,
  Code2, 
  Network, 
  Camera, 
  ShieldCheck, 
  Cloud, 
  Rocket, 
  Cpu, 
  BarChart3, 
  Wrench, 
  GraduationCap,
  Palette,
  Printer
} from 'lucide-react';
import { servicesData } from '../data/content';

const iconMap = {
  Code2: Code2,
  CodeXml: Code2,
  Network: Network,
  Camera: Camera,
  ShieldCheck: ShieldCheck,
  Cloud: Cloud,
  Rocket: Rocket,
  Cpu: Cpu,
  BarChart3: BarChart3,
  Wrench: Wrench,
  GraduationCap: GraduationCap,
  Palette: Palette,
  Printer: Printer,
};

export default function ServicesPage({ onOpenQuote }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="pt-28 bg-slate-50/70 min-h-screen relative overflow-hidden">
      {/* Decorative corner waves */}
      <div className="absolute top-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-gradient-to-br from-[#0B2A6B]/15 via-sky-400/10 to-transparent rounded-br-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-gradient-to-bl from-[#FBBF24]/20 via-amber-200/10 to-transparent rounded-bl-[120px] pointer-events-none" />

      {/* ── Section Header matching design ── */}
      <section className="pt-10 pb-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <span className="w-8 sm:w-14 h-1 bg-[#FBBF24] rounded-full" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2A6B] tracking-tight">
              Nos Services
            </h1>
            <span className="w-8 sm:w-14 h-1 bg-[#FBBF24] rounded-full" />
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Des solutions innovantes pour propulser votre entreprise vers l'excellence
          </p>
        </div>
      </section>

      {/* ── Services 2-column Grid with horizontal split cards ── */}
      <section className="pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {servicesData.map((svc) => {
              const IconComponent = iconMap[svc.icon] || Code2;

              return (
                <div
                  key={svc.id}
                  className="group bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col sm:flex-row gap-5 items-stretch"
                >
                  {/* Left: Image container with rounded inner corners */}
                  <div className="w-full sm:w-[46%] h-56 sm:h-auto min-h-[220px] rounded-2xl overflow-hidden shrink-0 relative bg-slate-100">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {svc.badge && (
                      <span className="absolute top-3 left-3 bg-[#FBBF24] text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  {/* Right: Content container */}
                  <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
                    <div className="min-w-0">
                      {/* Icon + Title Header */}
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#1565C0] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#0B2A6B] transition-colors">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-[#0B2A6B] leading-snug group-hover:text-[#1565C0] transition-colors break-words">
                          {svc.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 line-clamp-3 break-words">
                        {svc.fullDesc || svc.shortDesc}
                      </p>

                      {/* 3 Key features with green checkmarks */}
                      <ul className="space-y-1.5 mb-4">
                        {svc.features.slice(0, 3).map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs font-semibold text-slate-700 min-w-0">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="leading-snug line-clamp-1">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Action buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 mt-auto">
                      <button
                        onClick={() => setSelectedService(svc)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-blue-50 text-[#1565C0] hover:bg-[#1565C0] hover:text-white transition-all cursor-pointer shadow-2xs whitespace-nowrap"
                      >
                        <span>Voir les détails</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      <button
                        onClick={() => onOpenQuote(svc)}
                        className="inline-flex items-center gap-1.5 text-xs font-black px-3.5 py-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 transition-all active:scale-95 cursor-pointer shadow-sm hover:shadow whitespace-nowrap"
                      >
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>Demander un devis</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal service details */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="relative h-56 overflow-hidden rounded-t-3xl">
              <img src={selectedService.image} alt={selectedService.title} className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A6B]/80 to-transparent"/>
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5"/>
              </button>
              <div className="absolute bottom-4 left-6">
                <span className="bg-[#FBBF24] text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full">{selectedService.badge}</span>
                <h3 className="text-2xl font-black text-white mt-1">{selectedService.title}</h3>
              </div>
            </div>
            <div className="p-7">
              <p className="text-sm text-slate-600 leading-relaxed mb-6">{selectedService.fullDesc}</p>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Ce qui est inclus :</h4>
              <ul className="space-y-2.5 mb-7">
                {selectedService.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => { setSelectedService(null); onOpenQuote(selectedService); }}
                className="w-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 font-black py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
              >
                Demander un devis pour ce service <ArrowRight className="w-4 h-4"/>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
