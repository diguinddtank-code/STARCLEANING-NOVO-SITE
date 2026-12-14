"use client";

import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, ListChecks, SprayCan, Sparkles, PackageOpen, Luggage, Building2, HardHat, type LucideIcon } from 'lucide-react';

const Services: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const toggleCard = (index: number) => {
    setActiveCard(activeCard === index ? null : index);
  };

  const servicesData = [
    {
      title: "Residential Cleaning",
      slug: "residential-cleaning",
      icon: SprayCan,
      description: "Keep your home consistently fresh with our weekly or bi-weekly plans.",
      image: "/images/residential.png",
      alt: "Star Cleaning SC team members wiping down a glass table in a client's living room",
      tag: "MOST POPULAR",
      details: ["Dusting all surfaces", "Vacuuming carpets", "Mopping floors", "Sanitizing bathrooms", "Kitchen detailing", "Making beds"]
    },
    {
      title: "Deep Cleaning",
      slug: "deep-cleaning",
      icon: Sparkles,
      description: "Perfect for spring cleaning or first-time service. We touch every surface.",
      image: "/images/deep-cleaning.webp",
      alt: "Gloved hands deep cleaning a kitchen countertop and stovetop with cleaning spray",
      details: ["Baseboards & doors", "Inside windows", "Deep scrub tiles", "Cabinet exteriors", "Light fixtures", "Vents & fans"]
    },
    {
      title: "Move In / Move Out",
      slug: "move-in-move-out-cleaning",
      icon: PackageOpen,
      description: "Secure your deposit or prepare your new home. Empty home specialist.",
      image: "/images/move-in-out.webp",
      alt: "Moving boxes packed in a living room ready for a move-in or move-out clean",
      details: ["Inside cabinets", "Inside appliances", "Deep bathroom clean", "Spot clean walls", "Window tracks", "Garage sweep"]
    },
    {
      title: "Vacation Rental / Airbnb",
      slug: "vacation-rental-airbnb-cleaning",
      icon: Luggage,
      description: "Fast turnovers for 5-star host ratings. Linen service included.",
      image: "/images/airbnb.webp",
      alt: "Hand holding a phone with the Airbnb app open in a rental apartment kitchen",
      details: ["Same-day turnover", "Linen changing", "Restocking essentials", "Damage reporting", "Key management", "Welcome setups"]
    },
    {
      title: "Commercial Office",
      slug: "commercial-office-cleaning",
      icon: Building2,
      description: "Office spaces, retail stores, and medical facilities. Flexible hours.",
      image: "/images/commercial.webp",
      alt: "Wiping down an office desk near a computer monitor",
      details: ["Reception areas", "Cubicles/Offices", "Breakrooms", "Restrooms", "Trash removal", "Floor maintenance"]
    },
    {
      title: "Post-Construction",
      slug: "post-construction-cleaning",
      icon: HardHat,
      description: "Removing dust and debris after renovation or new builds.",
      image: "/images/post-construction.webp",
      alt: "Room mid-renovation with construction dust and debris on the floor",
      details: ["Drywall dust removal", "Sticker removal", "Fixture polishing", "Vent vacuuming", "Cabinet interiors", "Final detail"]
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-32 bg-gray-50 relative overflow-hidden">
      
      {/* Replaced messy pattern with clean, subtle decorative blobs for a premium look */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-100 rounded-full blur-[120px] opacity-40 translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="up" width="full">
            <div className="text-center mb-10 lg:mb-16 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-star-blue"></span>
              <span className="text-star-blue font-bold uppercase tracking-[0.2em] text-xs">Our Services</span>
              <span className="w-8 h-px bg-star-blue"></span>
            </div>
            {/* H2 optimized for High Intent Keywords including Summerville */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium mb-4 lg:mb-6 text-slate-900 tracking-tight leading-[1.15]">
                Premium House Cleaning <br/> in <span className="text-star-blue">Charleston, Summerville & Nexton.</span>
            </h2>
            <p className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
                Whether you need a weekly maid service, move-out cleaning, or a one-time deep clean, our vetted professionals have you covered across the Lowcountry.
            </p>
            </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 100}>
                <ServiceCard 
                {...service}
                isOpen={activeCard === index}
                onClick={() => toggleCard(index)}
                />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  title: string;
  slug: string;
  icon: LucideIcon;
  description: string;
  image: string;
  alt: string;
  tag?: string;
  details: string[];
  isOpen: boolean;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, slug, icon: Icon, description, image, alt, tag, details, isOpen, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`h-full group bg-white rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 ease-out border border-gray-100 overflow-hidden cursor-pointer flex flex-col ${isOpen ? 'ring-2 ring-star-blue ring-offset-2' : ''}`}
    >
      {/* Reduced height on mobile for compactness */}
      <div className={`relative overflow-hidden transition-all duration-500 ${isOpen ? 'h-24 lg:h-32' : 'h-48 lg:h-56'}`}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transform group-hover:scale-110 transition duration-700 ease-out" 
        />
        {tag && (
          <div className="absolute top-3 right-3 lg:top-4 lg:right-4 bg-yellow-400 text-blue-900 px-2 py-0.5 lg:px-3 lg:py-1 rounded-full text-[9px] lg:text-[10px] font-black uppercase z-20 shadow-md">
            {tag}
          </div>
        )}
      </div>
      
      <div className="p-6 lg:p-8 flex-grow flex flex-col relative">
        <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl -mt-12 lg:-mt-14 relative z-20 flex items-center justify-center shadow-lg transition-colors duration-300 mb-3 lg:mb-4 ${isOpen ? 'bg-star-blue text-white' : 'bg-white text-star-blue'}`}>
             <Icon className="inline-block shrink-0 align-[-0.125em] h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
        </div>

        {/* H3 for SEO relevance */}
        <h3 className="text-lg lg:text-2xl font-bold text-gray-900 font-heading leading-tight mb-2 lg:mb-3 group-hover:text-star-blue transition-colors">{title}</h3>
        
        <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">{description}</p>
        
        {/* Animated Checklist Section using Grid Rows */}
        <div 
          className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className="overflow-hidden min-h-0">
             <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100 mt-2">
                <h4 className="text-xs font-bold uppercase text-star-blue mb-4 tracking-wider flex items-center gap-2">
                    <ListChecks className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> Service Checklist:
                </h4>
                
                <ul className="space-y-3 mb-6">
                  {details.map((detail, idx) => (
                    <li 
                      key={idx} 
                      className={`flex items-start text-sm text-gray-700 font-medium transition-all duration-500 ease-out transform ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}
                      style={{ transitionDelay: isOpen ? `${idx * 50}ms` : '0ms' }}
                    >
                      <div className="w-5 h-5 rounded-full bg-white border border-green-200 text-green-500 flex items-center justify-center mr-3 shadow-sm mt-0.5 shrink-0">
                          <Check className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                      </div>
                      <span className="leading-snug">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Prominent CTA Button */}
                <Link 
                    href={`/services/${slug}/`} 
                    onClick={(e) => e.stopPropagation()} 
                    className={`w-full bg-star-blue hover:bg-star-dark text-white font-black py-4 rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center gap-3 transition-all duration-500 transform hover:-translate-y-1 active:scale-95 ${isOpen ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-4 opacity-0'}`}
                >
                    <span className="uppercase tracking-wide text-sm">Learn More</span>
                    <ArrowRight className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] animate-pulse" aria-hidden="true" />
                </Link>
             </div>
          </div>
        </div>

        <div className="mt-auto pt-5 lg:pt-6 flex items-center justify-between border-t border-gray-50">
          <span className={`text-[10px] lg:text-xs font-bold uppercase tracking-wider transition-colors ${isOpen ? 'text-gray-400' : 'text-star-blue group-hover:underline'}`}>
              {isOpen ? 'Close Checklist' : 'View Checklist'}
          </span>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen ? 'bg-gray-100 border-gray-200 rotate-180' : 'border-blue-100 bg-blue-50 text-star-blue group-hover:bg-star-blue group-hover:text-white group-hover:border-transparent'}`}>
            <ChevronDown className="inline-block shrink-0 align-[-0.125em] h-3 w-3" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;