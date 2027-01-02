"use client";

import React, { useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { sendTeamAlert } from '@/lib/team';
import { ChoiceGroup as RadioGroup, InputGroup, LangToggle, TextGroup, goToField } from '@/components/team/FormFields';
import { ArrowRight, Check, Loader2, MailOpen, User, Phone, MapPin } from 'lucide-react';

const translations = {
  en: {
    title: "Apply Now",
    subtitle: "Takes less than 2 minutes.",
    fullName: "Full Name",
    namePlaceholder: "John Doe",
    phone: "Phone Number",
    phonePlaceholder: "(843) 555-0123",
    city: "City you live in",
    cityPlaceholder: "e.g. Charleston, SC",
    experience: "Cleaning Experience?",
    exp1: "1+ year",
    exp2: "Less than 1 year",
    exp3: "No experience",
    transport: "Own transportation?",
    yes: "Yes",
    no: "No",
    availability: "Weekday availability?",
    avail1: "Full-time",
    avail2: "Part-time",
    avail3: "Not available",
    solo: "Comfortable cleaning solo?",
    solo2: "Prefer team",
    details: "Detail-oriented & follow checklists?",
    details2: "More or less",
    workAuth: "Authorized to work in the US?",
    startDate: "Available to start?",
    start1: "Immediately",
    start2: "Within 2 weeks",
    start3: "2+ weeks",
    whyUs: "Why do you want to work with Star Cleaning?",
    whyPlaceholder: "Tell us briefly...",
    submit: "Submit Application",
    thanks: "Thanks!",
    contactSoon: "We'll contact you soon.",
    sending: "Sending...",
    need: "Please answer this.",
    needPhone: "Write the full number, with area code.",
    fail: "We could not send your application. Check your connection and tap the button again. Your answers are still here. You can also text us at (843) 297-9935."
  },
  pt: {
    title: "Candidate-se",
    subtitle: "Leva menos de 2 minutos.",
    fullName: "Nome Completo",
    namePlaceholder: "Maria Silva",
    phone: "Telefone",
    phonePlaceholder: "(843) 555-0123",
    city: "Cidade onde mora",
    cityPlaceholder: "ex: Charleston, SC",
    experience: "Experiência com limpeza?",
    exp1: "Mais de 1 ano",
    exp2: "Menos de 1 ano",
    exp3: "Nenhuma experiência",
    transport: "Possui veículo próprio?",
    yes: "Sim",
    no: "Não",
    availability: "Disponibilidade na semana?",
    avail1: "Tempo integral",
    avail2: "Meio período",
    avail3: "Não disponível",
    solo: "Confortável limpando sozinha(o)?",
    solo2: "Prefiro em equipe",
    details: "É detalhista e segue checklists?",
    details2: "Mais ou menos",
    workAuth: "Autorização para trabalhar nos EUA?",
    startDate: "Disponibilidade para começar?",
    start1: "Imediatamente",
    start2: "Em até 2 semanas",
    start3: "Mais de 2 semanas",
    whyUs: "Por que deseja trabalhar na Star Cleaning?",
    whyPlaceholder: "Conte-nos brevemente...",
    submit: "Enviar Candidatura",
    thanks: "Obrigado!",
    contactSoon: "Entraremos em contato em breve.",
    sending: "Enviando...",
    need: "Responda esta pergunta.",
    needPhone: "Escreva o número completo, com código de área.",
    fail: "Não deu para enviar sua candidatura. Confira sua internet e toque no botão de novo. Suas respostas continuam aqui. Você também pode mandar mensagem para (843) 297-9935."
  },
  es: {
    title: "Aplica Ahora",
    subtitle: "Toma menos de 2 minutos.",
    fullName: "Nombre Completo",
    namePlaceholder: "María Pérez",
    phone: "Teléfono",
    phonePlaceholder: "(843) 555-0123",
    city: "Ciudad donde vives",
    cityPlaceholder: "ej: Charleston, SC",
    experience: "¿Experiencia en limpieza?",
    exp1: "Más de 1 año",
    exp2: "Menos de 1 año",
    exp3: "Sin experiencia",
    transport: "¿Tienes vehículo propio?",
    yes: "Sí",
    no: "No",
    availability: "¿Disponibilidad en la semana?",
    avail1: "Tiempo completo",
    avail2: "Medio tiempo",
    avail3: "No disponible",
    solo: "¿Te sientes cómoda(o) limpiando sola(o)?",
    solo2: "Prefiero en equipo",
    details: "¿Prestas atención a los detalles y checklists?",
    details2: "Más o menos",
    workAuth: "¿Autorización para trabajar en EE. UU.?",
    startDate: "¿Disponibilidad para empezar?",
    start1: "Inmediatamente",
    start2: "En 2 semanas",
    start3: "Más de 2 semanas",
    whyUs: "¿Por qué quieres trabajar con Star Cleaning?",
    whyPlaceholder: "Cuéntanos brevemente...",
    submit: "Enviar Solicitud",
    thanks: "¡Gracias!",
    contactSoon: "Te contactaremos pronto.",
    sending: "Enviando...",
    need: "Responde esta pregunta.",
    needPhone: "Escribe el número completo, con código de área.",
    fail: "No se pudo enviar tu solicitud. Revisa tu conexión y toca el botón otra vez. Tus respuestas siguen aquí. También puedes escribirnos al (843) 297-9935."
  }
};

export default function CareersForm({ 
  lang: externalLang, 
  setLang: externalSetLang 
}: { 
  lang?: 'en' | 'pt' | 'es', 
  setLang?: (l: 'en' | 'pt' | 'es') => void 
} = {}) {
  const [internalLang, setInternalLang] = useState<'en' | 'pt' | 'es'>('es');
  const lang = externalLang || internalLang;
  const setLang = externalSetLang || setInternalLang;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    city: '',
    experience: '',
    transport: '',
    availability: '',
    solo: '',
    details: '',
    workAuth: '',
    phone: '',
    startDate: '',
    whyUs: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [missing, setMissing] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  const t = translations[lang];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setMissing(prev => prev.filter(m => m !== name));
  };

  const err = (name: string) => missing.includes(name) ? (name === 'phone' ? t.needPhone : t.need) : undefined;

  const calculateScore = (data: typeof formData) => {
    let score = 0;
    
    // Experience (Max 25)
    if (data.experience === '1_plus_years') score += 25;
    else if (data.experience === 'less_than_1_year') score += 10;
    
    // Transport (Critical - Max 20)
    if (data.transport === 'yes') score += 20;
    
    // Availability (Max 20)
    if (data.availability === 'full_time') score += 20;
    else if (data.availability === 'part_time') score += 10;
    
    // Solo (Max 10)
    if (data.solo === 'yes') score += 10;
    else if (data.solo === 'prefer_team') score += 5;
    
    // Details (Max 10)
    if (data.details === 'yes') score += 10;
    else if (data.details === 'more_or_less') score += 5;
    
    // Work Auth (Critical - Max 15)
    if (data.workAuth === 'yes') score += 15;

    return Math.min(score, 100);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Every question is required. Show what is missing and go to it, instead of a silent button.
    const miss = (Object.keys(formData) as (keyof typeof formData)[]).filter(k =>
      k === 'phone' ? formData.phone.replace(/\D/g, '').length < 10 : !formData[k].trim()
    );
    const order = Array.from(formRef.current?.querySelectorAll<HTMLElement>('[data-field]') || []).map(el => el.dataset.field || '');
    miss.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    setMissing(miss);
    if (miss.length) {
      goToField(formRef.current, miss[0]);
      return;
    }

    setIsSubmitting(true);
    setFailed(false);

    try {
      const qualificationScore = calculateScore(formData);

      const { error: supabaseError } = await supabase
        .from('job_applications')
        .insert([{
          full_name: formData.fullName,
          phone: formData.phone,
          city: formData.city,
          experience: formData.experience,
          has_transport: formData.transport === 'yes',
          availability: formData.availability,
          comfortable_solo: formData.solo === 'yes',
          detail_oriented: formData.details,
          work_auth: formData.workAuth === 'yes',
          start_date: formData.startDate,
          why_us: formData.whyUs,
          language_used: lang,
          qualification_score: qualificationScore,
          status: 'new'
        }]);

      // Not saved: say so and keep the answers on screen. Never thank someone for a lost application.
      if (supabaseError) throw supabaseError;

      // Job applications have their own Meta Pixel and dataLayer events, so they are never counted as
      // customer leads (BookingForm owns 'Lead' and 'form_submit_success').
      try {
        if (typeof (window as any).fbq === 'function') {
          (window as any).fbq('trackCustom', 'JobApplication', {
            content_name: 'Job Application',
            value: qualificationScore,
            currency: 'USD'
          });
        }
      } catch (err) {
        console.error("Meta Pixel tracking failed", err);
      }
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({ event: 'job_application_submit' });

      sendTeamAlert('vaga', { ...formData, language: lang, qualificationScore, source: 'careers_page' });

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Error submitting application:', error);
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 text-center flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-75"></div>
          <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-5xl shadow-xl shadow-green-500/30">
              <Check className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
          </div>
        </div>
        <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">{t.thanks}</h3>
        <p className="text-gray-500 font-medium text-lg mb-8 max-w-sm leading-relaxed">
          {lang === 'en' && "Your application has been successfully submitted! We're reviewing your profile and will contact you very soon via phone."}
          {lang === 'pt' && "Sua candidatura foi enviada com sucesso! Estamos revisando seu perfil e entraremos em contato muito em breve pelo telefone."}
          {lang === 'es' && "¡Su solicitud ha sido enviada con éxito! Estamos revisando su perfil y nos pondremos en contacto con usted muy pronto por teléfono."}
        </p>
        <div className="bg-gray-50 rounded-xl p-4 w-full flex items-center justify-center gap-3 text-sm font-bold text-gray-600 border border-gray-100">
           <MailOpen className="inline-block shrink-0 align-[-0.125em] h-[18px] w-[18px] text-blue-500" aria-hidden="true" />
           <span>{t.contactSoon}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden relative border border-gray-100/50">
      
      {/* Header and Language Selector */}
      <div className="p-6 md:p-8 border-b border-gray-100 bg-white relative z-10 flex flex-col items-center">
        <div className="mb-6 w-full flex justify-center"><LangToggle lang={lang} setLang={setLang} /></div>

        <h3 className="text-2xl md:text-3xl font-black text-gray-900">{t.title}</h3>
        <p className="text-gray-500 text-sm font-medium mt-2">{t.subtitle}</p>
      </div>
      
      <div className="p-6 md:p-8 bg-white">
        <form id="careers-form" ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
          
          {/* Personal Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <InputGroup 
              label={t.fullName} 
              name="fullName" 
              error={err("fullName")}
              icon={User} 
              placeholder={t.namePlaceholder} 
              value={formData.fullName} 
              onChange={handleChange} 
              required 
            />

            <InputGroup 
              label={t.phone} 
              name="phone" 
              error={err("phone")}
              type="tel"
              icon={Phone} 
              placeholder={t.phonePlaceholder} 
              value={formData.phone} 
              onChange={handleChange} 
              required 
            />
          </div>

          <InputGroup 
            label={t.city} 
            name="city" 
            error={err("city")}
            icon={MapPin} 
            placeholder={t.cityPlaceholder} 
            value={formData.city} 
            onChange={handleChange} 
            required 
          />

          <RadioGroup 
            label={t.experience}
            name="experience"
            error={err("experience")}
            value={formData.experience}
            onChange={handleChange}
            required
            cols={3}
            options={[
              { label: t.exp1, value: '1_plus_years' },
              { label: t.exp2, value: 'less_than_1_year' },
              { label: t.exp3, value: 'none' }
            ]}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <RadioGroup 
              label={t.transport}
              name="transport"
              error={err("transport")}
              value={formData.transport}
              onChange={handleChange}
              required
              cols={2}
              options={[
                { label: t.yes, value: 'yes' },
                { label: t.no, value: 'no' }
              ]}
            />

            <RadioGroup 
              label={t.workAuth}
              name="workAuth"
              error={err("workAuth")}
              value={formData.workAuth}
              onChange={handleChange}
              required
              cols={2}
              options={[
                { label: t.yes, value: 'yes' },
                { label: t.no, value: 'no' }
              ]}
            />
          </div>

          <RadioGroup 
            label={t.availability}
            name="availability"
            error={err("availability")}
            value={formData.availability}
            onChange={handleChange}
            required
            cols={3}
            options={[
              { label: t.avail1, value: 'full_time' },
              { label: t.avail2, value: 'part_time' },
              { label: t.avail3, value: 'no' }
            ]}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <RadioGroup 
              label={t.solo}
              name="solo"
              error={err("solo")}
              value={formData.solo}
              onChange={handleChange}
              required
              cols={2}
              options={[
                { label: t.yes, value: 'yes' },
                { label: t.solo2, value: 'prefer_team' }
              ]}
            />

            <RadioGroup 
              label={t.details}
              name="details"
              error={err("details")}
              value={formData.details}
              onChange={handleChange}
              required
              cols={3}
              options={[
                { label: t.yes, value: 'yes' },
                { label: t.details2, value: 'more_or_less' },
                { label: t.no, value: 'no' }
              ]}
            />
          </div>

          <RadioGroup 
            label={t.startDate}
            name="startDate"
            error={err("startDate")}
            value={formData.startDate}
            onChange={handleChange}
            required
            cols={3}
            options={[
              { label: t.start1, value: 'immediately' },
              { label: t.start2, value: 'within_2_weeks' },
              { label: t.start3, value: 'more_than_2_weeks' }
            ]}
          />

          <TextGroup
            label={t.whyUs}
            name="whyUs"
            placeholder={t.whyPlaceholder}
            value={formData.whyUs}
            onChange={handleChange}
            required
            error={err("whyUs")}
          />

        </form>
      </div>

      <div className="p-4 md:p-6 bg-gray-50 border-t border-gray-100">
          {failed && (
            <div role="alert" className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-sm font-semibold text-red-700">{t.fail}</div>
          )}
          <button 
            type="submit" 
            form="careers-form"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl font-black text-white bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg shadow-blue-900/20 transform hover:-translate-y-0.5 transition-all text-base md:text-lg active:scale-95 flex items-center justify-center gap-2 touch-manipulation disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <><Loader2 className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] animate-spin" aria-hidden="true" /> {t.sending}</>
            ) : (
              <>{t.submit} <ArrowRight className="inline-block shrink-0 align-[-0.125em] h-3.5 w-3.5" aria-hidden="true" /></>
            )}
          </button>
      </div>
    </div>
  );
}
