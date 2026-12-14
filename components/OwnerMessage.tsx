import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone, Quote } from 'lucide-react';

interface OwnerMessageProps {
  quoteHref?: string;
}

const OwnerMessage: React.FC<OwnerMessageProps> = ({ quoteHref = '/#quote' }) => {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden isolate">
      {/* Background Decor - Hidden on mobile for performance and cleaner look */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none hidden lg:block">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl mix-blend-multiply animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-50 rounded-full blur-3xl mix-blend-multiply animate-pulse-slow" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-24">

          {/* Left Side: Image & Decor */}
          <div className="lg:w-5/12 relative flex flex-col items-center group">
            
            {/* Speech Bubble - Only visible on desktop to save space on mobile */}
            <div className="hidden lg:block absolute -top-8 -right-12 z-20 animate-float pointer-events-none">
               <div className="bg-white text-star-blue p-6 rounded-3xl rounded-bl-none shadow-[0_10px_30px_rgba(0,0,0,0.15)] max-w-[240px] relative border border-gray-100 transform rotate-2 group-hover:rotate-0 transition-transform duration-500">
                  <p className="font-bold text-sm leading-snug italic font-heading">
                    <Quote className="inline-block shrink-0 align-[-0.125em] h-[18px] w-[18px] fill-current text-star-blue mr-2" aria-hidden="true" />
                    I promise cleaning day will be the best day of the week!
                  </p>
                  {/* Bubble Tail */}
                  <div className="absolute -bottom-3 left-0 w-6 h-6 bg-white border-b border-l border-gray-100 transform rotate-45 skew-x-12 translate-x-2"></div>
               </div>
            </div>

            {/* Main Image Container */}
            <div className="relative z-10 w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] lg:w-[380px] lg:h-[475px]">
              {/* Abstract shapes behind */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-star-blue rounded-[2rem] lg:rounded-[3rem] transform rotate-3 scale-[1.03] shadow-lg group-hover:rotate-2 transition-transform duration-500"></div>
              
              <Image
                src="/images/owner-photo.jpg"
                alt="Mariana, owner of Star Cleaning SC, holding a Cleaning for a Reason charity card"
                fill
                sizes="(max-width: 1024px) 280px, 380px"
                className="rounded-[2rem] lg:rounded-[3rem] shadow-2xl border-4 lg:border-[6px] border-white relative z-10 object-cover"
              />
              
              {/* Badge Overlay - Enhanced & Enabled on Mobile */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-left-6 z-30 block animate-pulse-slow">
                 <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-white rounded-full p-1.5 lg:p-2 shadow-2xl block">
                    <div className="w-full h-full rounded-full border-2 border-dashed border-blue-900 flex flex-col items-center justify-center text-center bg-white text-blue-900 overflow-hidden relative group-hover:scale-105 transition-transform">
                       <span data-count className="relative text-xl sm:text-2xl lg:text-3xl font-black leading-none mb-0.5 lg:mb-1">18</span>
                       <span className="relative text-[6px] sm:text-[8px] lg:text-[9px] uppercase font-bold tracking-wider leading-tight">Years<br/>Experience</span>
                    </div>
                 </div>
              </div>
            </div>

          </div>

          {/* Right Side: Blue Box Content */}
          <div className="lg:w-6/12 w-full mt-4 lg:mt-0">
             <div className="bg-gradient-to-br from-[#009FE3] to-star-dark text-white rounded-3xl lg:rounded-[3rem] lg:rounded-tl-none p-6 md:p-14 shadow-2xl relative overflow-hidden isolate">
                
                {/* Texture/Pattern */}
                <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4 lg:mb-6">
                        <span className="w-8 h-px bg-blue-200"></span>
                        <div className="inline-flex items-center gap-2">
                          <div className="relative h-6 w-12">
                            <Image 
                                src="/images/veteran-owned-badge.png"
                                alt="Veteran Owned" 
                                fill
                                sizes="48px"
                                className="object-contain"
                            />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">Veteran-Owned Care</span>
                        </div>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium mb-4 lg:mb-6 text-white tracking-tight leading-[1.15]">
                      A Clean Home <br/>
                      <span className="text-blue-200">Starts Here.</span>
                    </h2>
                    
                    <div className="space-y-4 lg:space-y-6 text-blue-50 text-sm md:text-lg leading-relaxed font-medium opacity-90">
                        <p>
                            Thank you for visiting! For <strong>18 years</strong>, Star Cleaning SC has been dedicated to serving families in <strong>Charleston, Summerville</strong>, and the Lowcountry.
                        </p>
                        <p>
                            As a <strong>Veteran Owned Business</strong>, we bring discipline, integrity, and respect to every home we clean. We treat your home with the same care as our own.
                        </p>
                    </div>

                    <div className="mt-6 lg:mt-8 flex items-center gap-4">
                        <div className="h-px bg-white/20 flex-grow"></div>
                        <span className="font-handwriting text-2xl md:text-4xl text-blue-200 transform -rotate-3 block text-center sm:text-right font-bold mt-2">
                           Mariana & The Team
                        </span>
                        <div className="h-px bg-white/20 flex-grow"></div>
                    </div>

                    <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row gap-4 lg:gap-5 items-center">
                        <Link href={quoteHref} className="w-full sm:w-auto bg-white hover:bg-blue-50 text-star-blue px-8 py-3.5 lg:py-4 rounded-xl font-black shadow-[0_10px_20px_rgba(0,0,0,0.2)] transform hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-3">
                            <span>Get Your Free Quote</span>
                            <ArrowRight className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                        </Link>
                        <a href="tel:+18432979935" className="group flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-white/10 transition">
                             <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition">
                                <Phone className="inline-block shrink-0 align-[-0.125em] h-3.5 w-3.5 lg:h-4 lg:w-4 text-blue-200" aria-hidden="true" />
                             </div>
                             <div className="flex flex-col">
                                 <span className="text-[10px] font-bold opacity-70 uppercase tracking-wider">Call or Text</span>
                                 <span className="text-base lg:text-lg font-black text-white group-hover:text-blue-200 transition">(843) 297-9935</span>
                             </div>
                        </a>
                    </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OwnerMessage;