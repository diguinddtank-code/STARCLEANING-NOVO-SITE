"use client";

import React, { useState } from 'react';
import HeroVideo from '../../components/HeroVideo';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CareersForm from '@/components/CareersForm';
import Image from 'next/image';
import Script from 'next/script';
import { BadgeCheck, CalendarCheck, CalendarDays, Check, Flag, TrendingUp, Users, Wallet } from 'lucide-react';

const translations = {
  es: {
    workWith: "Trabaja Con",
    subtitle: "18 años sirviendo en Lowcountry. Horario estable, pago competitivo.",
    joinTeam: "Únete a nuestro equipo",
    applyTwoMins: "Aplica en 2 minutos",
    exp: "18 Años de Experiencia",
    veteran: "Negocio de Veteranos",
    rated: "Equipo Local en Crecimiento",
    whyWork: "¿Por qué trabajar con nosotros?",
    schedTitle: "Horario consistente",
    schedDesc: "Disfruta de un horario estable. Sin sobrecarga, sin agotamiento.",
    payTitle: "Pago competitivo",
    payDesc: "Gran pago base + propinas + claros aumentos por desempeño.",
    checkTitle: "Listas de control claras",
    checkDesc: "Proporcionamos checklists detallados y soporte total del equipo.",
    growTitle: "Crecimiento real",
    growDesc: "Promovemos desde adentro. Oportunidades para avanzar fácilmente."
  },
  pt: {
    workWith: "Trabalhe Com a",
    subtitle: "18 anos servindo a região. Horário estável, ótimo pagamento.",
    joinTeam: "Junte-se a nós",
    applyTwoMins: "Aplique em 2 minutos",
    exp: "18 Anos de Experiência",
    veteran: "Empresa de Veteranos",
    rated: "Equipe Local em Crescimento",
    whyWork: "Por que trabalhar conosco?",
    schedTitle: "Horário 100% fixo",
    schedDesc: "Aproveite um cronograma estável. Sem surpresas ou esgotamentos.",
    payTitle: "Pagamento justo",
    payDesc: "Ótimo piso + gorjetas + planos claros de bônus por desempenho.",
    checkTitle: "Checklists claros",
    checkDesc: "Damos passo a passo detalhados e suporte da equipe para você crescer.",
    growTitle: "Crescimento real",
    growDesc: "Promovemos internamente. Várias chances de subir dentro da empresa."
  },
  en: {
    workWith: "Work With",
    subtitle: "18 years serving the Lowcountry. Stable schedule, competitive pay.",
    joinTeam: "Join Our Team",
    applyTwoMins: "Apply in 2 minutes",
    exp: "18 Years Experience",
    veteran: "Veteran Owned",
    rated: "Growing Local Team",
    whyWork: "Why Work With Us?",
    schedTitle: "Consistent schedule",
    schedDesc: "Enjoy a stable and reliable schedule. No overload, no burnout.",
    payTitle: "Competitive pay",
    payDesc: "Great base pay + tips + clear performance raises over time.",
    checkTitle: "Clear checklists",
    checkDesc: "We provide detailed checklists and full team support to help you succeed.",
    growTitle: "Real growth",
    growDesc: "We promote from within. Opportunities to advance easily in the company."
  }
};

export default function CareersClient() {
  const [lang, setLang] = useState<'es' | 'pt' | 'en'>('es');
  const t = translations[lang];

  return (
    <main className="min-h-screen bg-white font-sans selection:bg-yellow-200 selection:text-star-blue">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-16 pb-16 lg:pt-20 lg:pb-20 overflow-hidden bg-slate-900 text-white min-h-[90vh] flex items-start">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <HeroVideo className="w-full h-full object-cover object-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-900/50 to-slate-900" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
            {/* Left Content (Text & Visuals) */}
            <div className="lg:col-span-5 text-center lg:text-left lg:sticky lg:top-28">
              <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-5">
                <span className="w-2 h-2 rounded-full bg-[#00b4db] animate-pulse"></span>
                <span className="text-[#38bdf8] font-black uppercase tracking-[0.2em] text-[11px]">Join Our Team</span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black text-white mb-4 tracking-tight leading-[1.1] drop-shadow-lg">
                  {t.workWith} <br className="hidden sm:block" />
                  <span className="text-[#38bdf8] drop-shadow-[0_2px_10px_rgba(0,74,173,0.8)]">Star Cleaning.</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium mb-6">
                  {t.subtitle}
              </p>

              {/* Quick Perks Pill Tags */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-semibold">
                  <Check className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px] text-[#38bdf8]" aria-hidden="true" /> {t.schedTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-semibold">
                  <Check className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px] text-[#38bdf8]" aria-hidden="true" /> {t.payTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-semibold">
                  <Check className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px] text-[#38bdf8]" aria-hidden="true" /> {t.growTitle}
                </span>
              </div>
              
              <div className="hidden lg:block w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative group">
                  <div className="absolute inset-0 bg-blue-600/20 mix-blend-overlay z-10 pointer-events-none"></div>
                  <Image 
                    src="/images/residential.png"
                    alt="Star Cleaning SC team members wiping down a glass table in a client's living room"
                    width={600}
                    height={380}
                    className="w-full h-[240px] xl:h-[260px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent p-5 z-20">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
                              <Check className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                          </div>
                          <div>
                              <p className="text-white font-bold whitespace-nowrap text-sm sm:text-base">{t.joinTeam}</p>
                              <p className="text-blue-200 text-xs font-medium">{t.applyTwoMins}</p>
                          </div>
                      </div>
                  </div>
              </div>
            </div>

            {/* Right Content (Form) */}
            <div className="lg:col-span-7 w-full max-w-xl mx-auto lg:mx-0 lg:max-w-none relative z-20">
              <CareersForm lang={lang} setLang={setLang} />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Credibility Bar */}
      <div className="w-full bg-[#004aad] text-white py-4 shadow-inner relative z-20">
          <div className="container mx-auto px-4 flex flex-wrap justify-center items-center gap-4 md:gap-12 text-[10px] md:text-sm font-black uppercase tracking-widest text-center">
              <div className="flex items-center gap-1.5 md:gap-2">
                  <CalendarCheck className="inline-block shrink-0 align-[-0.125em] h-4 w-4 md:h-[18px] md:w-[18px] text-yellow-400" aria-hidden="true" />
                  <span>{t.exp}</span>
              </div>
              <div className="hidden sm:block text-blue-300">|</div>
              <div className="flex items-center gap-1.5 md:gap-2">
                  <Flag className="inline-block shrink-0 align-[-0.125em] h-4 w-4 md:h-[18px] md:w-[18px] text-yellow-400" aria-hidden="true" />
                  <span>{t.veteran}</span>
              </div>
              <div className="hidden sm:block text-blue-300">|</div>
              <div className="flex items-center gap-1.5 md:gap-2 flex-grow sm:flex-grow-0 justify-center w-full sm:w-auto">
                  <Users className="inline-block shrink-0 align-[-0.125em] h-4 w-4 md:h-[18px] md:w-[18px] text-yellow-400" aria-hidden="true" />
                  <span>{t.rated}</span>
              </div>
          </div>
      </div>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12 md:mb-16">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="w-8 h-px bg-star-blue"></span>
                    <span className="text-star-blue font-bold uppercase tracking-[0.2em] text-xs">Perks &amp; Culture</span>
                    <span className="w-8 h-px bg-star-blue"></span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl font-medium text-slate-900 tracking-tight leading-[1.15]">{t.whyWork}</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                  {/* Card 1 */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center md:text-left">
                      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 font-black text-2xl mx-auto md:mx-0">
                          <CalendarDays className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{t.schedTitle}</h3>
                      <p className="text-gray-500 font-medium text-sm">{t.schedDesc}</p>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center md:text-left">
                      <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 font-black text-2xl mx-auto md:mx-0">
                          <Wallet className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{t.payTitle}</h3>
                      <p className="text-gray-500 font-medium text-sm">{t.payDesc}</p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center md:text-left">
                      <div className="w-14 h-14 bg-yellow-50 rounded-2xl flex items-center justify-center text-yellow-600 mb-6 font-black text-2xl mx-auto md:mx-0">
                          <BadgeCheck className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{t.checkTitle}</h3>
                      <p className="text-gray-500 font-medium text-sm">{t.checkDesc}</p>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center md:text-left">
                      <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-6 font-black text-2xl mx-auto md:mx-0">
                          <TrendingUp className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{t.growTitle}</h3>
                      <p className="text-gray-500 font-medium text-sm">{t.growDesc}</p>
                  </div>
              </div>
          </div>
      </section>

      <Footer />
    </main>
  );
}
