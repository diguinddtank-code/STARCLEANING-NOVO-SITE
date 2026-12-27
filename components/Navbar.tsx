"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Phones and tablets: the bar slides away while reading down and comes back on the first scroll up.
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  
  // Mobile accordion states
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(window.innerWidth < 1024 && y > 160 && delta > 0);
        lastY.current = y;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-500 ease-in-out border-b border-transparent ${hidden && !isMobileMenuOpen ? '-translate-y-full' : ''}
        ${scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-lg py-2 border-gray-100' 
          : 'bg-white py-3 md:py-4 shadow-sm'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link prefetch={false} href="/" className="flex items-center group relative z-50">
            <div className={`relative aspect-[348/159] transition-all duration-500 ${scrolled ? 'w-[112px] md:w-[140px] lg:w-[124px] xl:w-[140px]' : 'w-[150px] md:w-[190px] lg:w-[150px] xl:w-[184px]'}`}>
              <Image 
                src="/images/logo-mark-tight.png"
                alt="Star Cleaning SC logo"
                fill
                sizes="(max-width: 768px) 150px, 190px"
                className="object-contain"
                priority
                referrerPolicy="no-referrer"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex space-x-6 text-sm font-bold uppercase tracking-wider text-gray-600">
              
              {/* Services Dropdown */}
              <div className="relative group py-2">
                <button className="flex items-center gap-1 hover:text-star-blue transition-colors duration-300">
                  Services <ChevronDown className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                </button>
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
                  <div className="py-2">
                    <Link prefetch={false} href="/services/residential-cleaning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Residential Cleaning</Link>
                    <Link prefetch={false} href="/services/deep-cleaning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Deep Cleaning</Link>
                    <Link prefetch={false} href="/services/move-in-move-out-cleaning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Move In/Out Cleaning</Link>
                    <Link prefetch={false} href="/services/vacation-rental-airbnb-cleaning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Airbnb Cleaning</Link>
                    <Link prefetch={false} href="/services/commercial-office-cleaning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Commercial Cleaning</Link>
                    <Link prefetch={false} href="/services/post-construction-cleaning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Post-Construction</Link>
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <Link prefetch={false} href="/services" className="block px-4 py-2 text-xs font-black text-star-blue hover:bg-blue-50">SEE ALL SERVICES &rarr;</Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Locations Dropdown */}
              <div className="relative group py-2">
                <button className="flex items-center gap-1 hover:text-star-blue transition-colors duration-300">
                  Locations <ChevronDown className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                </button>
                <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
                  <div className="py-2">
                    <Link prefetch={false} href="/locations/charleston" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Charleston</Link>
                    <Link prefetch={false} href="/locations/north-charleston" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">North Charleston</Link>
                    <Link prefetch={false} href="/locations/ladson" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Ladson</Link>
                    <Link prefetch={false} href="/locations/goose-creek" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Goose Creek</Link>
                    <Link prefetch={false} href="/locations/summerville" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Summerville</Link>
                    <Link prefetch={false} href="/locations/james-island" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">James Island</Link>
                    <Link prefetch={false} href="/locations/daniel-island" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Daniel Island</Link>
                    <Link prefetch={false} href="/locations/johns-island" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Johns Island</Link>
                    <Link prefetch={false} href="/locations/mount-pleasant" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-star-blue">Mount Pleasant</Link>
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <Link prefetch={false} href="/locations" className="block px-4 py-2 text-xs font-black text-star-blue hover:bg-blue-50">ALL SERVICE AREAS &rarr;</Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link prefetch={false} href="/about-us" className="hover:text-star-blue transition-colors duration-300 relative group py-2">
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-star-blue transition-all duration-300 ease-out group-hover:w-full"></span>
              </Link>
              <Link prefetch={false} href="/blog" className="hover:text-star-blue transition-colors duration-300 relative group py-2">
                Blog
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-star-blue transition-all duration-300 ease-out group-hover:w-full"></span>
              </Link>
              <Link prefetch={false} href="/contact" className="hover:text-star-blue transition-colors duration-300 relative group py-2">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-star-blue transition-all duration-300 ease-out group-hover:w-full"></span>
              </Link>
              <Link prefetch={false} href="/#faq" className="hover:text-star-blue transition-colors duration-300 relative group py-2">
                FAQ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-star-blue transition-all duration-300 ease-out group-hover:w-full"></span>
              </Link>
            </nav>

            <div className="flex items-center gap-6 pl-6 border-l border-gray-200">
              <div className="text-right hidden xl:block">
                <p className="text-[10px] uppercase text-gray-400 font-bold tracking-widest mb-0.5">Call or Text Us</p>
                <a href="tel:+18432979935" className="text-xl font-black text-gray-900 hover:text-star-blue transition-colors leading-none tracking-tight">
                  (843) 297-9935
                </a>
              </div>
              <Link prefetch={false} href="/#quote" className="btn-cta bg-star-blue hover:bg-star-dark text-white px-7 py-3 rounded-full font-bold shadow-lg shadow-blue-200 flex items-center gap-2 transform hover:-translate-y-1 transition-all duration-300">
                <span>Get Free Quote</span>
                <ArrowRight className="inline-block shrink-0 align-[-0.125em] h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="lg:hidden text-2xl text-gray-800 p-2 focus:outline-none z-50 relative"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
                <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 transition-all duration-500 lg:hidden overflow-y-auto ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          
          <Link prefetch={false} 
            href="/#quote" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full bg-star-blue text-white text-center py-4 rounded-xl shadow-lg font-black text-lg mb-8"
          >
            Get Free Quote
          </Link>

          <nav className="flex flex-col gap-4 text-lg font-bold text-gray-800 w-full pb-20">
            
            {/* Services Accordion */}
            <div className="border-b border-gray-100 pb-2">
              <button 
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full py-2 hover:text-star-blue transition-colors"
              >
                Services
                <ChevronDown className={`inline-block shrink-0 align-[-0.125em] h-3.5 w-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <div className={`flex flex-col gap-3 pl-4 overflow-hidden transition-all duration-300 ${servicesOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
                <Link prefetch={false} href="/services/residential-cleaning" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Residential Cleaning</Link>
                <Link prefetch={false} href="/services/deep-cleaning" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Deep Cleaning</Link>
                <Link prefetch={false} href="/services/move-in-move-out-cleaning" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Move In/Out Cleaning</Link>
                <Link prefetch={false} href="/services/vacation-rental-airbnb-cleaning" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Airbnb Cleaning</Link>
                <Link prefetch={false} href="/services/commercial-office-cleaning" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Commercial Cleaning</Link>
                <Link prefetch={false} href="/services/post-construction-cleaning" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Post-Construction</Link>
                <Link prefetch={false} href="/services" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-black text-star-blue mt-2">SEE ALL SERVICES &rarr;</Link>
              </div>
            </div>

            {/* Locations Accordion */}
            <div className="border-b border-gray-100 pb-2">
              <button 
                onClick={() => setLocationsOpen(!locationsOpen)}
                className="flex items-center justify-between w-full py-2 hover:text-star-blue transition-colors"
              >
                Locations
                <ChevronDown className={`inline-block shrink-0 align-[-0.125em] h-3.5 w-3.5 transition-transform duration-300 ${locationsOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <div className={`flex flex-col gap-3 pl-4 overflow-hidden transition-all duration-300 ${locationsOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
                <Link prefetch={false} href="/locations/charleston" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Charleston</Link>
                <Link prefetch={false} href="/locations/north-charleston" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">North Charleston</Link>
                <Link prefetch={false} href="/locations/ladson" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Ladson</Link>
                <Link prefetch={false} href="/locations/goose-creek" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Goose Creek</Link>
                <Link prefetch={false} href="/locations/summerville" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Summerville</Link>
                <Link prefetch={false} href="/locations/james-island" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">James Island</Link>
                <Link prefetch={false} href="/locations/daniel-island" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Daniel Island</Link>
                <Link prefetch={false} href="/locations/johns-island" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Johns Island</Link>
                <Link prefetch={false} href="/locations/mount-pleasant" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-gray-600 font-medium">Mount Pleasant</Link>
                <Link prefetch={false} href="/locations" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-black text-star-blue mt-2">ALL SERVICE AREAS &rarr;</Link>
              </div>
            </div>

            <Link prefetch={false} href="/about-us" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100 hover:text-star-blue transition-colors">About Us</Link>
            <Link prefetch={false} href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100 hover:text-star-blue transition-colors">Blog</Link>
            <Link prefetch={false} href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100 hover:text-star-blue transition-colors">Contact</Link>
            <Link prefetch={false} href="/#faq" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100 hover:text-star-blue transition-colors">FAQ</Link>
            
            <div className="mt-6">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Call or Text:</p>
              <a href="tel:+18432979935" className="text-3xl font-black text-star-blue flex items-center gap-3">
                <Phone className="inline-block shrink-0 align-[-0.125em] h-5 w-5" aria-hidden="true" /> (843) 297-9935
              </a>
            </div>
          </nav>
      </div>
    </header>
  );
};

export default Navbar;