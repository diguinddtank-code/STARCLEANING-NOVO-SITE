"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';
import { attributionFields } from '../lib/attribution';
import { sizeRangeIndex, nearestOptionIndex, planEstimate, high, money, type Frequency } from '../lib/pricing';
import HolidayHeader, { SegmentedProgress } from './HolidayHeader';
import { HOLIDAY_OFFER } from '../lib/holidayOffer';
import { ArrowLeft, ArrowRight, BrushCleaning, CalendarCheck, CalendarDays, Cat, Check, CircleCheck, Clock, Dog, Flag, Gift, Loader2, Lock, MessageCircleMore, Minus, PackageOpen, Plus, RotateCw, ShieldHalf, ShieldUser, Star, Ticket, X, ReceiptText, User, Mail, Phone, MapPin, type LucideIcon } from 'lucide-react';
import { BUSINESS_CONFIG } from '../lib/businessConfig';

interface BookingFormProps {
  initialData?: any;
  variant?: 'default' | 'full' | 'glass';
  hideSidebar?: boolean;
  showPricing?: boolean;
  showScheduling?: boolean;
  isPromo?: boolean;
  promoCode?: string;
  theme?: 'default' | 'holiday'; // visual only; webhook payload and flow are the same
}

// STANDARD OPERATING HOURS
const DAILY_SLOTS = [
    { time: '08:30 AM', label: 'Morning Arrival' },
    { time: '11:30 AM', label: 'Mid-Day Arrival' },
    { time: '02:30 PM', label: 'Afternoon Arrival' }
];

const ServiceOption = ({ selected, onClick, icon: Icon, title, subtitle, badge, badgeColor }: any) => (
    <div 
        onClick={onClick}
        className={`relative p-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-4 touch-manipulation ${
            selected 
            ? 'border-[#00b4db] bg-blue-50/30 shadow-sm' 
            : 'border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50'
        }`}
    >
        {badge && (
            <div className={`absolute -top-2.5 right-4 px-2 py-0.5 rounded text-[9px] font-black text-white uppercase tracking-wider shadow-sm ${badgeColor}`}>
                {badge}
            </div>
        )}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-colors ${
            selected ? 'bg-[#00b4db] text-white shadow-md' : 'bg-gray-100 text-gray-400'
        }`}>
            <Icon className="inline-block shrink-0 align-[-0.125em] h-5 w-5" aria-hidden="true" />
        </div>
        <div className="flex-grow">
            <h4 className={`font-black text-base ${selected ? 'text-[#00b4db]' : 'text-gray-800'}`}>{title}</h4>
            <p className="text-xs text-gray-500 font-medium">{subtitle}</p>
        </div>
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
            selected ? 'border-[#00b4db] bg-[#00b4db] text-white' : 'border-gray-200'
        }`}>
            {selected && <Check className="inline-block shrink-0 align-[-0.125em] h-3 w-3" aria-hidden="true" />}
        </div>
    </div>
);

const BookingForm: React.FC<BookingFormProps> = ({ 
  initialData, 
  variant = 'default', 
  hideSidebar = false,
  showPricing = false, // when true, shows estimates from lib/pricing.ts; the payload always carries them
  showScheduling = false, // Disabled per user request
  isPromo = false,
  promoCode = "SUMMER SPARKLE",
  theme = 'default'
}) => {
  const isHoliday = theme === 'holiday';
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showLockPopup, setShowLockPopup] = useState(false);
  const [hasBookedTime, setHasBookedTime] = useState(false);
  
  // Demo mode (?demo=1): walks through every step but sends nothing (no webhook, GTM or Meta event).
  const [isDemo, setIsDemo] = useState(false);
  useEffect(() => {
    setIsDemo(new URLSearchParams(window.location.search).get('demo') === '1');
  }, []);

  const isFull = variant === 'full';
  const isGlass = variant === 'glass';
  
  // Calendar State
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableTimeSlots, setAvailableTimeSlots] = useState<any[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  // SIMULATED DATABASE (In a real app, this comes from your API)
  // Format: "YYYY-MM-DD_TIME"
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);

  // City Lookup
  const [city, setCity] = useState<string | null>(null);

  // Refs for scrolling
  const formTopRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    zipCode: '',
    bedrooms: 3, 
    bathrooms: 2, 
    sqft: 1500,
    hasDog: false,
    hasCat: false,
    serviceType: 'Standard House Cleaning',
    frequency: 'Weekly' // Default changed to Weekly as requested
  });

  const [serviceTab, setServiceTab] = useState<'Recurring' | 'One-Time'>('Recurring');

  // Holiday theme asks "when" instead of "how often": it's a one-time holiday clean,
  // and the chosen window goes to the webhook as `preferredTiming`
  const [preferredTiming, setPreferredTiming] = useState(HOLIDAY_OFFER.timings[1].label);
  useEffect(() => {
      if (isHoliday) setFormData(prev => ({ ...prev, frequency: 'One-Time' }));
  }, [isHoliday]);

  useEffect(() => {
      if (formData.frequency === 'One-Time') {
          setServiceTab('One-Time');
      } else {
          setServiceTab('Recurring');
      }
  }, [formData.frequency]);

  // --- SCROLL TO TOP ON STEP CHANGE ---
  useEffect(() => {
    // Only scroll if we are not on step 1 to avoid jumping on initial load
    if (step > 1 && formTopRef.current) {
        // Reduced timeout for snappier feel
        setTimeout(() => {
             formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
    }
  }, [step]);

  // --- HANDLE INITIAL DATA FROM HERO ---
  useEffect(() => {
    if (initialData) {
        setFormData(prev => ({
            ...prev,
            ...initialData,
            serviceType: initialData.serviceType || prev.serviceType
        }));
        
        if (initialData.fullName && initialData.email) {
            setStep(2);
        }

        if (initialData.serviceType && initialData.serviceType.includes("Move")) {
             setFormData(prev => ({ ...prev, frequency: 'One-Time' }));
        }
    }
  }, [initialData]);

  // --- CALENDAR GENERATOR ---
  useEffect(() => {
    const dates: Date[] = [];
    const today = new Date();
    let current = new Date(today);
    current.setDate(current.getDate() + 1); // Start tomorrow

    // Generate next available slots (Tuesdays and Thursdays only)
    while (dates.length < 10) {
        const day = current.getDay();
        // 2 = Tuesday, 4 = Thursday
        if (day === 2 || day === 4) { 
            dates.push(new Date(current));
        }
        current.setDate(current.getDate() + 1);
    }
    setAvailableDates(dates);
    
    // REMOVED FAKE BOOKED SLOTS - NOW USING SUPABASE ONLY

  }, []);

  // --- PRICING (Star Cleaning Pricing Sheet > ALL PRICES, see lib/pricing.ts) ---
  // Same columns as the CRM: the One-Time option is a "Deep Clean Reset" at the Deep Clean price,
  // a Move In/Out request uses the Move In/Out column, and every recurring plan starts with an
  // "Initial Deep Clean" and then repeats at its own price.
  const isMove = formData.serviceType.includes('Move');
  const isOneTime = formData.frequency === 'One-Time' || isMove;
  const rangeIndex = sizeRangeIndex(formData.sqft);
  const plan = planEstimate(
    rangeIndex,
    nearestOptionIndex(rangeIndex, formData.bedrooms, formData.bathrooms),
    isOneTime ? 'One-Time' : (formData.frequency as Frequency),
    isMove
  );
  const firstName = formData.fullName.trim().split(" ")[0];
  const pair = (p: readonly [number, number]) => `$${p[0]} - $${p[1]}`;

  // --- WEBHOOK HELPER ---
  const submitWebhook = async (stage: string, extraData = {}) => {
      const payload = {
        ...formData,
        initialCleanPrice: pair(plan.initial),
        recurringPrice: plan.recurring ? pair(plan.recurring) : "N/A",
        frequencySavings: "$0.00",
        cityDetected: city || "Not Detected",
        stage,
        ...extraData,
        // Where the lead came from (Google Ads / Meta / organic / direct), saved on the lead by n8n
        ...attributionFields(),
        submittedAt: new Date().toISOString()
      };

      let url = "";

      // Logic: Only send to specific webhooks on specific stages
      if (stage === "Quote Range Generated") {
          url = isPromo ? "https://webhook.infra-remakingautomacoes.cloud/webhook/scpromo" : "https://webhook.infra-remakingautomacoes.cloud/webhook/scsite";
      } else if (stage === "Walkthrough Scheduled") {
          url = "https://webhook.infra-remakingautomacoes.cloud/webhook/scsiteagenda";
      } else {
          return false;
      }

      if (!url) return false;

      if (isDemo) {
          console.info('[BookingForm demo] nothing sent. Payload that would go to', url, payload);
          return true;
      }

      // Fire the conversion event immediately, before attempting the webhook call,
      // so a slow/unreachable webhook can never suppress the Google Ads conversion.
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({ event: 'form_submit_success' });

      try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            console.log("Webhook successful");
        }

        return true;
      } catch (error) {
        console.error("Error submitting webhook", error);
        return false;
      }
  };

  // --- VERIFICAÇÃO DE DISPONIBILIDADE EM TEMPO REAL (SUPABASE) ---
  const fetchBookedSlotsFromBackend = async () => {
      try {
          const { data, error } = await supabase
              .from('bookings')
              .select('slot_id');

          if (error) {
              // Silently ignore network errors like "Failed to fetch" to prevent app crash overlay
              // console.warn("Supabase fetch failed, defaulting to all available slots.");
              return;
          }

          if (data) {
              // Extrai apenas os IDs dos slots (ex: ["Fri Feb 27 2026_08:30 AM"])
              const bookedIds = data.map(item => item.slot_id);
              setBookedSlots(prev => [...prev, ...bookedIds]);
          }
      } catch (error) {
          // Silently ignore
      }
  };

  useEffect(() => {
      // fetchBookedSlotsFromBackend(); // Disabled temporarily per user request
  }, []);

  // --- AVAILABILITY CHECKER ---
  const fetchTimeSlotsForDate = async (dateStr: string) => {
      setIsLoadingSlots(true);
      setAvailableTimeSlots([]); 
      setSelectedTime(null);

      setTimeout(() => {
        const calculatedSlots = DAILY_SLOTS.map(slot => {
            const slotKey = `${dateStr}_${slot.time}`;
            const isBooked = bookedSlots.includes(slotKey);
            
            return {
                ...slot,
                available: !isBooked,
                isBooked: isBooked
            };
        });

        setAvailableTimeSlots(calculatedSlots);
        setIsLoadingSlots(false);
      }, 600); 
  };

  const handleDateSelect = (dateStr: string) => {
      setSelectedDate(dateStr);
      fetchTimeSlotsForDate(dateStr);
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'zipCode') {
        const cleanZip = value.replace(/\D/g, '').slice(0, 5);
        setFormData(prev => ({ ...prev, [name]: cleanZip }));

        if (cleanZip.length === 5) {
            // Local dictionary for Charleston area for instant, reliable lookup
            const LOCAL_ZIPS: Record<string, string> = {
                '29401': 'Charleston', '29403': 'Charleston', '29405': 'North Charleston',
                '29406': 'North Charleston', '29407': 'West Ashley', '29409': 'Charleston',
                '29412': 'James Island', '29414': 'West Ashley', '29418': 'North Charleston',
                '29420': 'North Charleston', '29424': 'Charleston', '29425': 'Charleston',
                '29492': 'Daniel Island', '29464': 'Mount Pleasant', '29466': 'Mount Pleasant',
                '29483': 'Summerville', '29484': 'Summerville', '29485': 'Summerville',
                '29486': 'Summerville', '29445': 'Goose Creek', '29410': 'Hanahan',
                '29455': 'Johns Island', '29451': 'Isle of Palms', '29482': "Sullivan's Island",
                '29439': 'Folly Beach', '29456': 'Ladson', '29461': 'Moncks Corner',
                '29429': 'Awendaw', '29449': 'Hollywood', '29470': 'Ravenel'
            };

            const setCitySuccess = (cityName: string) => setCity(cityName);

            if (LOCAL_ZIPS[cleanZip]) {
                setCitySuccess(LOCAL_ZIPS[cleanZip]);
            } else {
                try {
                    const response = await fetch(`https://api.zippopotam.us/us/${cleanZip}`);
                    if (response.ok && cleanZip.startsWith('294')) {
                        const data = await response.json();
                        setCitySuccess(data.places[0]['place name']);
                    } else if (cleanZip.startsWith('294')) {
                        // Fallback for any unknown 294xx zip code
                        setCitySuccess('the Lowcountry');
                    } else {
                        setCity(null);
                    }
                } catch (error) { 
                    if (cleanZip.startsWith('294')) {
                        setCitySuccess('the Lowcountry');
                    } else {
                        setCity(null); 
                    }
                }
            }
        } else { 
            setCity(null); 
        }
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const updateCounter = (field: 'bedrooms' | 'bathrooms', delta: number) => {
    setFormData(prev => ({
        ...prev,
        [field]: Math.max(1, prev[field] + delta)
    }));
  };

  const togglePet = (pet: 'hasDog' | 'hasCat') => {
      setFormData(prev => ({ ...prev, [pet]: !prev[pet] }));
  };

  const nextStep = (e?: React.MouseEvent) => {
      // IMPORTANT: Prevent form submission or bubbling
      if (e) {
          e.preventDefault();
          e.stopPropagation();
      }

      if (step === 1) {
          if (!formData.fullName || !formData.email || !formData.phone || !formData.zipCode) {
              alert("Please fill in all fields so we can save your quote.");
              return;
          }
      }
      
      // Removed the document.activeElement.blur() here because it causes the screen to "jump" 
      // on mobile before the click registers, forcing a second click.

      setStep(prev => prev + 1);
  };

  const prevStep = (e?: React.MouseEvent) => {
      if(e) e.preventDefault();
      setStep(prev => prev - 1);
  };

  const handleLockPrice = async (e?: React.MouseEvent) => {
    if(e) e.preventDefault();
    
    setIsSubmitting(true);
    
    // Track Lead Event on Facebook Pixel
    if (window.fbq && !isDemo) {
        window.fbq('track', 'Lead', {
            content_name: 'Quote Generated',
            value: 0,
            currency: 'USD'
        });
    }

    // Fires SC SITE Webhook (Step 3 -> 4)
    await submitWebhook("Quote Range Generated", isHoliday ? { preferredTiming } : {});
    setIsSubmitting(false);
    
    setShowLockPopup(true);
    setTimeout(() => {
        setShowLockPopup(false);
        if (showScheduling) {
            setStep(4);
        } else {
            // If no scheduling, go to a final "Thank You" or stay on 4 but with "Form Submitted"
            setStep(4);
        }
    }, 1500);
  };

  const resetForm = () => {
      setStep(1);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        zipCode: '',
        bedrooms: 3, 
        bathrooms: 2, 
        sqft: 1500,
        hasDog: false,
        hasCat: false,
        serviceType: 'Standard House Cleaning',
        frequency: 'Bi-Weekly'
      });
      setSelectedDate(null);
      setSelectedTime(null);
      setCity(null);
      setShowPopup(false);
      setHasBookedTime(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSkipScheduling = async () => {
      setHasBookedTime(false);
      setShowPopup(true);
  };

  const handleFinalBooking = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
        alert("Please select a date and time.");
        return;
    }
    
    setIsSubmitting(true);
    
    const slotKey = `${selectedDate}_${selectedTime}`;

    // 1. Save to Supabase (Source of Truth) - DISABLED PER USER REQUEST
    // try {
    //     const { error } = await supabase
    //         .from('bookings')
    //         .insert([
    //             { 
    //                 slot_id: slotKey,
    //                 customer_name: formData.fullName,
    //                 customer_email: formData.email,
    //                 customer_phone: formData.phone
    //             }
    //         ]);
    //
    //     if (error) {
    //         console.error("Supabase insert error:", error);
    //     } else {
    //         console.log("Supabase insert success");
    //     }
    // } catch (err) {
    //     console.error("Unexpected Supabase error:", err);
    // }

    // 2. Fires AGENDA Webhook (Step 5 confirmed) - Keep for notifications
    await submitWebhook("Walkthrough Scheduled", { visitDate: selectedDate, visitTime: selectedTime });
    
    // 3. "Reserve" the slot in our local state (Optimistic Update)
    setBookedSlots(prev => [...prev, slotKey]);

    setIsSubmitting(false);
    setHasBookedTime(true);
    setShowPopup(true);
  };

  const handleFrequencySelect = (freq: string) => {
      setFormData(prev => ({ ...prev, frequency: freq }));
      // Scroll down slightly to make the next button visible
      setTimeout(() => {
          const summaryBox = document.getElementById('quote-summary-box');
          if (summaryBox) {
              summaryBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
      }, 100);
  };

  return (
    <div className={`relative w-full ${isFull ? 'min-h-screen' : ''}`}>
      <div className={`${isFull ? 'w-full' : isGlass ? 'container mx-auto px-0 sm:px-2 relative z-10' : 'container mx-auto px-4 relative z-10'}`}>
        <div ref={formTopRef} className={`${
            isFull 
            ? 'w-full min-h-screen bg-white flex flex-col' 
            : isGlass
            ? 'w-full max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-[2rem] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.45)] overflow-hidden scroll-mt-20'
            : 'w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/10 scroll-mt-20'
        }`}>
          
          {/* CLASSIC BLUE HEADER */}
          {isPromo && !isHoliday && (
              <div className="bg-yellow-500 text-slate-900 text-center py-2 px-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
                  <Ticket className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                  Promo Code <span className="bg-white px-2 py-0.5 rounded tracking-widest uppercase shadow-sm">{promoCode}</span> auto-applied!
              </div>
          )}
          {isDemo && (
              <div className="bg-slate-900 text-white text-center py-2 px-4 text-xs font-bold tracking-wide">
                  DEMO MODE: nothing is sent
              </div>
          )}
          {isHoliday && <HolidayHeader firstName={firstName} promoCode={promoCode} />}
          {!isHoliday && (
          <div className={`bg-gradient-to-br from-star-blue to-star-dark ${isGlass ? 'p-4 sm:p-6' : 'p-6'} text-white relative overflow-hidden`}>
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/20 rounded-full blur-xl translate-y-1/2 -translate-x-1/4"></div>

              <div className="relative z-10">
                  <div className={`flex justify-between items-start ${isGlass ? 'mb-3 sm:mb-4' : 'mb-4'}`}>
                      {/* Veteran Badge */}
                      <div className="px-2 py-1 rounded border border-white/30 flex items-center gap-1.5">
                          <Flag className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px] text-red-400 opacity-90" aria-hidden="true" />
                          <span className="text-[9px] font-bold uppercase tracking-wider text-white">Veteran Owned</span>
                      </div>
                      
                      {/* Step Indicator */}
                      <div className="bg-blue-950/40 px-2 py-1 rounded text-[9px] font-bold uppercase tracking-widest text-white">
                          Step {step}/{showScheduling ? 5 : 4}
                      </div>
                  </div>

                  <h2 className={`${isGlass ? 'text-xl sm:text-2xl' : 'text-2xl'} font-black mb-1 font-heading tracking-tight`}>Get Your Time Back</h2>
                  <p className={`text-blue-200 text-xs font-medium opacity-90 ${isGlass ? 'mb-3 sm:mb-4' : 'mb-4'}`}>18 years of background-checked pros serving the Lowcountry.</p>

                  {/* Progress Bar */}
                  <div className="h-1.5 w-full bg-blue-950/50 rounded-full overflow-hidden">
                      <motion.div 
                          className="h-full bg-blue-300 rounded-full shadow-[0_0_10px_rgba(147,197,253,0.55)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${(step / (showScheduling ? 5 : 4)) * 100}%` }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                      />
                  </div>
              </div>
          </div>
          )}

          {/* Form Body */}
          <div className={`bg-white ${isHoliday ? 'p-4 sm:p-6' : 'p-5 md:p-6'} relative`}>

            {/* Section Title */}
            {isHoliday && (
                <>
                    <SegmentedProgress step={step} total={3} />
                    {step < 4 && (
                        <div className="mb-5">
                            <h3 className="font-heading text-lg font-extrabold leading-tight tracking-tight text-slate-900 min-[380px]:text-xl sm:text-2xl">
                                {step === 1 && `Where do we send your ${HOLIDAY_OFFER.discount} off?`}
                                {step === 2 && "Tell us about your home"}
                                {step === 3 && "When should we come?"}
                            </h3>
                        </div>
                    )}
                </>
            )}
            {!isHoliday && (
            <div className="mb-6 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                <h3 className="text-lg font-black text-gray-900">
                    {step === 1 && "Let's get in touch"}
                    {step === 2 && "Tell us about your home"}
                    {step === 3 && "Choose your service"}
                    {step === 4 && (showPricing ? "Your estimated price" : "You're All Set!")}
                    {step === 5 && "Schedule your walkthrough"}
                </h3>
            </div>
            )}

            <form className="flex-grow flex flex-col justify-between h-full relative" onSubmit={(e) => e.preventDefault()}>
              
              {/* SUCCESS OVERLAY POPUP */}
              <AnimatePresence>
                  {showLockPopup && (
                      <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 z-50 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl"
                      >
                          <motion.div 
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white text-4xl shadow-xl shadow-green-500/30 mb-4"
                          >
                              <Check className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                          </motion.div>
                          <motion.h3 
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.1 }}
                              className="text-2xl font-black text-gray-900"
                          >
                              {isHoliday ? 'Discount Locked!' : 'Quote Locked!'}
                          </motion.h3>
                          <motion.p 
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.2 }}
                              className="text-gray-500 font-medium mt-2"
                          >
                              Preparing your next steps...
                          </motion.p>
                      </motion.div>
                  )}
              </AnimatePresence>

              {/* FLUID ANIMATION CONTAINER */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={step} 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex-grow"
                >
              
                  {/* STEP 1: CONTACT */}
                  {step === 1 && isHoliday && (
                      <div>
                        <div className="grid grid-cols-2 gap-3">
                            <InputGroup compact className="col-span-2 md:col-span-1" label="Full Name" name="fullName" icon={User} placeholder="Full name" autoComplete="name" value={formData.fullName} onChange={handleChange} />
                            <InputGroup compact className="col-span-2 md:col-span-1" label="Email Address" name="email" type="email" icon={Mail} placeholder="Email" autoComplete="email" value={formData.email} onChange={handleChange} />
                            <InputGroup compact label="Phone Number" name="phone" type="tel" icon={Phone} placeholder="Phone" autoComplete="tel" value={formData.phone} onChange={handleChange} />
                            <InputGroup compact label="Zip Code" name="zipCode" type="text" inputMode="numeric" icon={MapPin} placeholder="ZIP code" autoComplete="postal-code" value={formData.zipCode} onChange={handleChange} maxLength={5} />
                        </div>
                        {city && (
                            <p className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-gray-700 animate-slide-in-bottom">
                                <CircleCheck className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] text-green-500" aria-hidden="true" />
                                Great news, we clean in <span className="text-star-blue">{city}</span>!
                            </p>
                        )}
                      </div>
                  )}
                  {step === 1 && !isHoliday && (
                      <div className="space-y-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <InputGroup label="Full Name" name="fullName" icon={User} placeholder="e.g., John Doe" value={formData.fullName} onChange={handleChange} />
                            <InputGroup label="Email Address" name="email" type="email" icon={Mail} placeholder="john@example.com" value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <InputGroup label="Phone Number" name="phone" type="tel" icon={Phone} placeholder="(555) 123-4567" value={formData.phone} onChange={handleChange} />
                            <InputGroup label="Zip Code" name="zipCode" type="text" icon={MapPin} placeholder="29401" value={formData.zipCode} onChange={handleChange} maxLength={5} />
                        </div>
                        <div className="flex justify-center gap-6 mt-2 pt-2 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                            <div className="flex items-center gap-1.5"><Lock className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> SSL Encrypted</div>
                            <div className="flex items-center gap-1.5"><ShieldHalf className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> No Spam Promise</div>
                        </div>
                        <AnimatePresence>
                        {city && (
                            <motion.div
                                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                className="mt-2 flex items-center gap-3 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-white p-3"
                            >
                                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-500 text-white shadow-sm shadow-green-500/30">
                                    <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-40 [animation-iteration-count:2]"></span>
                                    <Check className="inline-block shrink-0 align-[-0.125em] h-3.5 w-3.5 relative" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-sm font-black leading-tight text-gray-900">Available in <span className="text-star-blue">{city}</span></p>
                                    <a
                                        href="https://share.google/udkA7cxV0VCC39Ag2"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-gray-500 transition-colors hover:text-star-blue"
                                    >
                                        Local team in your area
                                        <span className="text-gray-300">&middot;</span>
                                        <Star className="inline-block shrink-0 align-[-0.125em] h-[9px] w-[9px] fill-current text-yellow-400" aria-hidden="true" />
                                        <span className="whitespace-nowrap">4.9 on Google</span>
                                    </a>
                                </div>
                            </motion.div>
                        )}
                        </AnimatePresence>
                      </div>
                  )}

                  {/* STEP 2: DETAILS */}
                  {step === 2 && (
                       <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    {/* Counters */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <Counter 
                                            label="Bedrooms" 
                                            value={formData.bedrooms} 
                                            onMinus={() => updateCounter('bedrooms', -1)} 
                                            onPlus={() => updateCounter('bedrooms', 1)} 
                                        />
                                        <Counter 
                                            label="Bathrooms" 
                                            value={formData.bathrooms} 
                                            onMinus={() => updateCounter('bathrooms', -1)} 
                                            onPlus={() => updateCounter('bathrooms', 1)} 
                                        />
                                    </div>

                                    {/* SqFt Slider */}
                                    <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                                        <div className="flex justify-between items-end mb-2">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Approx. Size</label>
                                            <span className="text-sm font-black text-star-blue bg-blue-50 px-2 py-0.5 rounded-md">{formData.sqft.toLocaleString()} sq ft</span>
                                        </div>
                                        <div className="relative px-1">
                                            <input 
                                                type="range" 
                                                min="500" 
                                                max="9000"
                                                step="100" 
                                                value={formData.sqft}
                                                onChange={(e) => setFormData(prev => ({ ...prev, sqft: parseInt(e.target.value) }))}
                                                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-star-blue"
                                            />
                                            <div className="flex justify-between text-[8px] font-bold text-gray-400 mt-1.5 uppercase tracking-wider">
                                                <span>Small Apt</span>
                                                <span>Large Home</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {/* Pets */}
                                    <div>
                                        <label className="text-[10px] font-bold text-gray-500 uppercase mb-1.5 block ml-1 tracking-wider">Pets in Home</label>
                                        <div className="flex flex-row gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, hasDog: !prev.hasDog }))}
                                                className={`flex-1 py-2 rounded-lg border-2 text-xs font-bold transition-all flex items-center justify-center gap-1.5 touch-manipulation ${formData.hasDog ? 'border-star-blue bg-blue-50 text-star-blue shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'}`}
                                            >
                                                <Dog className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> Dogs
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, hasCat: !prev.hasCat }))}
                                                className={`flex-1 py-2 rounded-lg border-2 text-xs font-bold transition-all flex items-center justify-center gap-1.5 touch-manipulation ${formData.hasCat ? 'border-star-blue bg-blue-50 text-star-blue shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'}`}
                                            >
                                                <Cat className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> Cats
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, hasDog: false, hasCat: false }))}
                                                className={`flex-1 py-2 rounded-lg border-2 text-xs font-bold transition-all flex items-center justify-center gap-1.5 touch-manipulation ${!formData.hasDog && !formData.hasCat ? 'border-gray-800 bg-gray-800 text-white shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'}`}
                                            >
                                                None
                                            </button>
                                        </div>
                                    </div>

                                    {formData.serviceType.includes("Move") && (
                                        <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-xl flex items-center gap-3 animate-pulse-slow">
                                            <PackageOpen className="inline-block shrink-0 align-[-0.125em] h-[18px] w-[18px] text-yellow-600" aria-hidden="true" />
                                            <p className="text-xs text-yellow-800 font-bold">Configured for Move In / Move Out Service</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                       </div>
                  )}

                  {/* STEP 3: FREQUENCY & SERVICE */}
                  {step === 3 && (
                      <div className="space-y-4 animate-fade-in">
                          {/* Holiday: timing selector */}
                          {isHoliday && (
                              <div className="grid grid-cols-3 gap-2">
                                  {HOLIDAY_OFFER.timings.map(({ label, dates, note }) => {
                                      const selected = preferredTiming === label;
                                      return (
                                          <button
                                              key={label}
                                              type="button"
                                              onClick={() => setPreferredTiming(label)}
                                              aria-pressed={selected}
                                              className={`relative flex flex-col items-center justify-center rounded-xl border-2 px-1 pb-2.5 pt-3.5 text-center transition-all touch-manipulation ${
                                                  selected
                                                  ? 'border-star-blue bg-blue-50 shadow-sm'
                                                  : 'border-gray-100 bg-white hover:border-gray-300 hover:bg-gray-50'
                                              }`}
                                          >
                                              <span className={`absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-1.5 py-px text-[8px] font-bold uppercase tracking-wider ${
                                                  selected ? 'bg-star-blue text-white' : 'border border-gray-200 bg-white text-gray-500'
                                              }`}>{note}</span>
                                              <span className={`text-[12px] font-extrabold leading-tight min-[380px]:text-[13px] ${selected ? 'text-star-dark' : 'text-gray-700'}`}>{label}</span>
                                              <span className={`mt-1 text-[10px] font-semibold tabular-nums ${selected ? 'text-star-blue' : 'text-gray-400'}`}>{dates}</span>
                                          </button>
                                      );
                                  })}
                              </div>
                          )}

                          {/* Frequency Selector */}
                          <div className={isHoliday ? 'hidden' : ''} role="radiogroup" aria-label="Cleaning frequency">
                              <div className="grid grid-cols-4 gap-1.5 pt-1.5 sm:gap-2">
                                  {['Weekly', 'Bi-Weekly', 'Monthly', 'One-Time'].map((freq) => {
                                      const selected = formData.frequency === freq;
                                      return (
                                          <button
                                              key={freq}
                                              type="button"
                                              role="radio"
                                              aria-checked={selected}
                                              onClick={() => handleFrequencySelect(freq)}
                                              className={`relative rounded-xl border-2 px-0.5 py-3 text-[12px] font-bold transition-all touch-manipulation sm:text-sm ${
                                                  selected
                                                  ? 'border-star-blue bg-star-blue text-white shadow-md shadow-blue-900/20'
                                                  : 'border-gray-100 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                                              }`}
                                          >
                                              {freq === 'Bi-Weekly' && (
                                                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-green-100 bg-green-50 px-1.5 py-px text-[8px] font-bold uppercase tracking-wider text-green-600">Popular</span>
                                              )}
                                              {freq}
                                          </button>
                                      );
                                  })}
                              </div>
                          </div>

                          {/* Pricing Presentation */}
                          {showPricing && (
                              <p className="mt-4 text-sm font-semibold text-gray-700">
                                  {firstName ? `Great news, ${firstName}! ` : 'Great news! '}Here&apos;s what your clean could look like.
                              </p>
                          )}
                          {!showPricing && (
                              <div id="quote-summary-box" className="mt-4 overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
                                  <div className="flex items-center justify-between gap-2 border-b border-blue-50 bg-blue-50/50 px-3 py-3">
                                      <h4 className="whitespace-nowrap text-[13px] font-bold leading-none text-blue-900 sm:text-sm">Your <span className="max-[359px]:hidden">Quote </span>Summary</h4>
                                      <div className="flex items-center gap-1.5 whitespace-nowrap text-[9px] font-bold uppercase leading-none tracking-wider text-green-600 sm:text-[10px]">
                                          <CircleCheck className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> <span>No Commitment</span>
                                      </div>
                                  </div>

                                  <div className="flex items-center gap-3 px-3 py-3 sm:px-4">
                                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-500 max-[359px]:hidden">
                                          <BrushCleaning className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                                      </div>
                                      <div className="min-w-0">
                                          <span className="block truncate text-[13px] font-bold text-gray-800 sm:text-sm">{isHoliday ? 'Holiday deep clean' : isOneTime ? plan.initialLabel : `${formData.frequency} cleaning`}</span>
                                          <span className="block truncate text-[11px] font-medium text-gray-500">{formData.bedrooms} bed &middot; {formData.bathrooms} bath &middot; {isHoliday ? preferredTiming : `${formData.sqft.toLocaleString("en-US")} sq ft`}</span>
                                      </div>
                                  </div>

                                  {isHoliday && (
                                      <>
                                          <div className="h-px w-full bg-gray-100"></div>
                                          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#fdf3e6] to-white px-3 py-3 sm:px-4">
                                              <div className="flex min-w-0 items-center gap-3">
                                                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#b3263a] text-white max-[359px]:hidden">
                                                      <Gift className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                                                  </div>
                                                  <div className="min-w-0">
                                                      <span className="block truncate text-[13px] font-bold text-gray-800 sm:text-sm">Holiday discount</span>
                                                      <span className="block truncate text-[11px] font-medium text-gray-500">Code {promoCode}, reserved for you</span>
                                                  </div>
                                              </div>
                                              <span className="shrink-0 rounded-lg bg-[#b3263a] px-2.5 py-1 text-xs font-black text-white">{HOLIDAY_OFFER.discount} OFF</span>
                                          </div>
                                      </>
                                  )}

                                  <div className="h-px w-full bg-gray-100"></div>
                                  <div className="flex items-center justify-between gap-3 bg-gray-50/70 px-3 py-3 sm:px-4">
                                      <div className="flex min-w-0 items-center gap-3">
                                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-star-blue max-[359px]:hidden">
                                              <Lock className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                                          </div>
                                          <div className="min-w-0">
                                              <span className="block truncate text-[13px] font-bold text-gray-800 sm:text-sm">Your exact price</span>
                                              <span className="block truncate text-[11px] font-medium text-gray-500">Texted to you within the hour</span>
                                          </div>
                                      </div>
                                      <span aria-hidden="true" className="shrink-0 select-none rounded-lg bg-white px-3 py-1.5 text-base font-black text-gray-900 shadow-sm ring-1 ring-gray-200 blur-[5px]">$000</span>
                                  </div>
                              </div>
                          )}

                          {showPricing && (
                          <div id="quote-summary-box" className="mt-2 overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
                              <div className="bg-blue-50/50 px-3 py-3 border-b border-blue-50 flex justify-between items-center gap-2">
                                  <h4 className="font-bold text-[13px] sm:text-sm text-blue-900 leading-none whitespace-nowrap">{showPricing ? 'Your Estimate' : 'Your Personalized Plan'}</h4>
                                  <div className="flex gap-1.5 text-green-600 font-bold text-[9px] sm:text-[10px] items-center uppercase tracking-wider leading-none whitespace-nowrap">
                                      <CircleCheck className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> <span>No Commitment</span>
                                  </div>
                              </div>
                              
                              <div className="p-0">
                                  {/* First Visit / One Time */}
                                  <div className="flex justify-between items-center px-3 sm:px-4 py-3 gap-2">
                                      <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
                                          <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 max-[359px]:hidden">
                                              <BrushCleaning className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                                          </div>
                                          <div className="min-w-0">
                                              <span className="block font-bold text-gray-800 text-[13px] sm:text-sm truncate">
                                                  {plan.initialLabel}
                                              </span>
                                              {showPricing && (
                                                  <span className="block text-[10px] font-medium text-gray-400 truncate">
                                                      {isOneTime ? 'One visit, a fresh start' : 'Your first visit, a fresh start'}
                                                  </span>
                                              )}
                                          </div>
                                      </div>
                                      <div className="text-right shrink-0">
                                          {showPricing ? (
                                              <span className="whitespace-nowrap">
                                                  <span className="mr-1 text-[10px] font-semibold text-gray-400">up to</span>
                                                  <span className="text-base sm:text-lg font-black text-gray-900">{money(high(plan.initial))}</span>
                                              </span>
                                          ) : (
                                              <span className="text-[10px] sm:text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md whitespace-nowrap">Quote Saved</span>
                                          )}
                                      </div>
                                  </div>

                                  {/* Ongoing Visits (If Recurring) */}
                                  {!isOneTime && (
                                      <>
                                          <div className="h-px w-full bg-gray-100"></div>
                                          <div className="flex justify-between items-center px-3 sm:px-4 py-3 bg-gray-50/50 gap-2">
                                              <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
                                                  <div className="w-6 h-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center shrink-0 max-[359px]:hidden">
                                                      <RotateCw className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
                                                  </div>
                                                  <div className="min-w-0">
                                                      <span className="block font-bold text-gray-800 text-[13px] sm:text-sm truncate">{showPricing ? `Then ${formData.frequency}` : `Ongoing ${formData.frequency}`}</span>
                                                      {showPricing && (
                                                          <span className="block text-[10px] font-medium text-gray-400 truncate">
                                                              {{ 'Weekly': 'Every week after that', 'Bi-Weekly': 'Every 2 weeks after that', 'Monthly': 'Every month after that' }[formData.frequency] ?? 'After that'}
                                                          </span>
                                                      )}
                                                  </div>
                                              </div>
                                              <div className="text-right shrink-0">
                                                  {showPricing && plan.recurring ? (
                                                      <span className="whitespace-nowrap">
                                                          <span className="mr-1 text-[10px] font-semibold text-gray-400">up to</span>
                                                          <span className="text-base sm:text-lg font-black text-blue-900">{money(high(plan.recurring))}</span>
                                                          <span className="ml-0.5 text-[10px] font-semibold text-gray-400">/visit</span>
                                                      </span>
                                                  ) : (
                                                      <span className="text-[10px] sm:text-[11px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md whitespace-nowrap">Discount Applied</span>
                                                  )}
                                              </div>
                                          </div>
                                      </>
                                  )}
                              </div>
                              
                              {showPricing && (
                                  <p className="px-4 pb-3 pt-2 text-center text-[11px] leading-snug text-gray-500">
                                      Just an estimate, not a fixed price. We&apos;ll go over your exact price together before we start, and we&apos;re always happy to work with you on it.
                                  </p>
                              )}

                              <div className="bg-gray-50 px-2 py-2 border-t border-gray-100 flex justify-center gap-4 sm:gap-6 items-center text-[9px] sm:text-[10px] font-medium text-gray-500 whitespace-nowrap">
                                  <span className="flex items-center gap-1.5"><ShieldHalf className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] text-green-500" aria-hidden="true" /> No Hidden Fees</span>
                                  <span className="flex items-center gap-1.5"><CalendarCheck className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] text-blue-400" aria-hidden="true" /> Cancel Anytime</span>
                              </div>
                          </div>
                          )}
                      </div>
                  )}

                  {/* STEP 4: DECISION */}
                  {step === 4 && (
                      <div className="py-2">
                          
                          <div className="bg-green-50 border border-green-100 rounded-2xl p-6 text-center shadow-sm mb-6 animate-zoom-in">
                              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-500 text-3xl mx-auto mb-4 animate-zoom-in">
                                  {showPricing ? <ReceiptText className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> : <Check className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />}
                              </div>
                              <h3 className="text-xl font-black text-gray-900 mb-1">{isHoliday ? (firstName ? `Your spot is reserved, ${firstName}!` : "Your spot is reserved!") : showPricing ? (firstName ? `You're all set, ${firstName}!` : "You're all set!") : (firstName ? `Got it, ${firstName}!` : "Got it!")}</h3>
                              <div className="text-sm text-gray-600">
                                 {showPricing && (
                                    <>
                                      <span className="block font-bold whitespace-nowrap">{plan.initialLabel}: up to {money(high(plan.initial))}</span>
                                      {plan.recurring && <span className="block font-bold whitespace-nowrap">Then {formData.frequency}: up to {money(high(plan.recurring))}/visit</span>}
                                      <span className="mt-2 block text-xs font-medium text-gray-500">Just an estimate. We&apos;ll go over your exact price together, no pressure.</span>
                                    </>
                                 )}
                                 {!showPricing && (
                                    isHoliday ? (
                                    <>
                                      <span className="block font-bold text-[#8e1b2b]">Your {HOLIDAY_OFFER.discount} holiday discount is locked in.</span>
                                      <span className="mt-1.5 block text-xs font-medium text-gray-500">Someone from our team will text or call <span className="font-bold text-star-blue">{formData.phone}</span> with your exact price, usually within the hour.</span>
                                    </>
                                    ) : (
                                    <>
                                      <span className="block font-bold text-green-600">We&apos;ll be in touch in the next few minutes.</span>
                                      <span className="mt-1.5 block text-xs font-medium text-gray-500">Someone from our team will text or call <span className="font-bold text-star-blue">{formData.phone}</span> with your exact price.</span>
                                    </>
                                    )
                                 )}
                              </div>
                          </div>

                          <div className="text-center">
                              {showScheduling && (
                                  <>
                                      <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
                                          Schedule a quick 15-min walkthrough to lock in your exact price.
                                      </p>
                                      
                                      <div className="flex flex-col gap-3">
                                          <button 
                                            type="button"
                                            onClick={() => setStep(5)}
                                            className="w-full bg-gradient-to-r from-[#00b4db] to-[#0083b0] text-white font-black py-4 rounded-xl shadow-lg shadow-blue-200 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex justify-center items-center gap-3 text-lg group touch-manipulation"
                                          >
                                              <span>See Availability</span>
                                              <CalendarDays className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] group-hover:rotate-12 transition-transform" aria-hidden="true" />
                                          </button>

                                          <button 
                                            type="button"
                                            onClick={handleSkipScheduling}
                                            className="text-gray-400 hover:text-gray-600 font-bold text-xs py-2 underline decoration-gray-300 hover:decoration-gray-500 transition-all touch-manipulation"
                                          >
                                              No thanks, just email me the quote
                                          </button>
                                      </div>
                                  </>
                              )}
                              
                              {!showScheduling && (
                                  <div className="flex flex-col gap-4">
                                      {showPricing ? (
                                          <p className="text-sm font-medium text-gray-600">
                                              You're one step closer to getting your weekend back. We'll text or call <span className="text-blue-600 font-bold">{formData.phone}</span> within the hour.
                                          </p>
                                      ) : (
                                          <div className="border-t border-gray-100 pt-5">
                                              <p className="font-serif text-lg italic leading-snug text-star-dark">
                                                  Your next free Saturday is closer than you think.
                                              </p>
                                              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                                  The beach, the ball game, a slow morning with the people you love. We&apos;ll take care of the cleaning so you can take care of that.
                                              </p>
                                          </div>
                                      )}
                                      {!showPricing && (
                                          <a href="sms:+18432979935" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold text-star-blue">
                                              <MessageCircleMore className="inline-block shrink-0 align-[-0.125em] h-3 w-3" aria-hidden="true" />
                                              <span className="max-[359px]:hidden">Need it sooner? </span>Text (843) 297-9935
                                          </a>
                                      )}
                                      <button
                                          type="button"
                                          onClick={resetForm}
                                          className="w-full bg-blue-900 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all"
                                      >
                                          Go Back to Home
                                      </button>
                                  </div>
                              )}
                          </div>
                      </div>
                  )}

                  {/* STEP 5: CALENDAR */}
                  {step === 5 && (
                      <div className="space-y-4">
                            <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-green-500 shadow-sm shrink-0">
                                    <Clock className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-blue-900 uppercase">15-Min Walkthrough</p>
                                    <p className="text-[10px] text-gray-500 font-medium">No cleaning today, just a quick look.</p>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-xs font-black text-gray-900 mb-2 uppercase tracking-wide">1. Select Day</h4>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
                                    {availableDates.map((date, idx) => {
                                        const dateStr = date.toDateString();
                                        const isSelected = selectedDate === dateStr;
                                        return (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => handleDateSelect(dateStr)}
                                                className={`min-w-[80px] p-2 rounded-xl border-2 text-center transition-all duration-200 snap-center transform ${
                                                    isSelected 
                                                    ? 'bg-star-blue text-white border-star-blue shadow-md scale-105' 
                                                    : 'bg-white border-gray-100 text-gray-600 hover:border-blue-200 hover:bg-gray-50'
                                                } touch-manipulation`}
                                            >
                                                <span className="block text-[9px] uppercase font-bold opacity-80">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                                <span className="block text-xl font-black">{date.getDate()}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {selectedDate && (
                                <div className="animate-slide-in-bottom">
                                    <h4 className="text-xs font-black text-gray-900 mb-2 uppercase tracking-wide">2. Arrival Window</h4>
                                    
                                    {isLoadingSlots ? (
                                        <div className="py-6 text-center text-xs font-bold text-gray-400 animate-pulse">
                                            <Loader2 className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] animate-spin mr-2" aria-hidden="true" /> Loading slots...
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                            {availableTimeSlots.length > 0 ? availableTimeSlots.map((slot, idx) => {
                                                const isSelected = selectedTime === slot.time;
                                                const isBooked = slot.isBooked;

                                                return (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        disabled={!slot.available}
                                                        onClick={() => setSelectedTime(slot.time)}
                                                        className={`p-3 rounded-xl border-2 text-left transition-all duration-200 group relative overflow-hidden ${
                                                            isBooked 
                                                            ? 'bg-gray-50 border-gray-100 cursor-not-allowed opacity-60' 
                                                            : isSelected
                                                                ? 'bg-green-50 border-green-500 shadow-sm scale-[1.02]'
                                                                : 'bg-white border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                                                        } touch-manipulation`}
                                                    >
                                                        <div className="flex justify-between items-center">
                                                            <span className={`text-sm font-black ${isBooked ? 'text-gray-400 line-through' : isSelected ? 'text-green-700' : 'text-gray-900'}`}>{slot.time}</span>
                                                            {!isBooked && isSelected && <CircleCheck className="inline-block shrink-0 align-[-0.125em] h-3 w-3 text-green-500 animate-zoom-in" aria-hidden="true" />}
                                                            {isBooked && <span className="text-[9px] font-bold text-red-400 bg-red-50 px-1.5 rounded uppercase">Full</span>}
                                                        </div>
                                                        <span className={`text-[9px] font-medium block ${isBooked ? 'text-gray-300' : 'text-gray-500 group-hover:text-gray-700'}`}>{slot.label}</span>
                                                    </button>
                                                );
                                            }) : (
                                                <div className="col-span-2 text-center py-2 text-xs text-gray-500">No slots available.</div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                      </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className={`${isHoliday ? 'mt-5' : 'mt-3'} flex items-center gap-3`}>
                {step > 1 && step < 4 && (
                    <button 
                        type="button"
                        onClick={prevStep}
                        className="w-12 h-12 rounded-xl font-bold text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 transition-all text-sm active:scale-95 touch-manipulation flex items-center justify-center shrink-0"
                        aria-label="Go Back"
                    >
                        <ArrowLeft className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                    </button>
                )}
                
                {step < 3 && (
                     <button 
                        type="button"
                        onClick={nextStep}
                        className="flex-grow py-3.5 rounded-xl font-black text-white bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg shadow-blue-900/20 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-base active:scale-95 group touch-manipulation"
                    >
                        <span>{isHoliday ? 'Continue' : 'Next Step'}</span>
                        <ArrowRight className="inline-block shrink-0 align-[-0.125em] h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </button>
                )}
                
                {step === 3 && (
                     <button 
                        type="button"
                        onClick={handleLockPrice}
                        disabled={isSubmitting}
                        className="flex-grow py-3.5 rounded-xl font-black text-white bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg shadow-blue-900/20 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-base active:scale-95 group disabled:opacity-70 disabled:cursor-not-allowed touch-manipulation relative overflow-hidden"
                    >
                        {/* Shine effect */}
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]"></div>
                        
                        {isSubmitting ? (
                            <Loader2 className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] animate-spin relative z-10" aria-hidden="true" />
                        ) : (
                            <div className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                                <span className="max-[359px]:text-sm">{isHoliday ? `Claim My ${HOLIDAY_OFFER.discount} Off` : 'Get My Exact Price'}</span>
                                <span className="max-[359px]:hidden"><ArrowRight className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] group-hover:translate-x-1 transition-transform" aria-hidden="true" /></span>
                            </div>
                        )}
                    </button>
                )}

                {step === 5 && (
                    <div className="flex gap-3 w-full">
                        <button 
                            type="button"
                            onClick={() => setStep(4)}
                            className="w-12 h-12 rounded-xl font-bold text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 transition-all text-sm active:scale-95 touch-manipulation flex items-center justify-center shrink-0"
                        >
                            <ArrowLeft className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                        </button>
                        <button 
                            type="button"
                            onClick={handleFinalBooking}
                            disabled={isSubmitting || !selectedDate || !selectedTime}
                            className="flex-grow py-3.5 rounded-xl font-black text-white bg-green-500 hover:bg-green-600 shadow-xl shadow-green-200/50 transform lg:hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-base relative overflow-hidden active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group touch-manipulation"
                        >
                            {isSubmitting ? (
                                <Loader2 className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] animate-spin" aria-hidden="true" />
                            ) : (
                                <>
                                    <span>Confirm Booking</span>
                                    <CircleCheck className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em] group-hover:scale-110 transition-transform" aria-hidden="true" />
                                </>
                            )}
                        </button>
                    </div>
                )}

              </div>
              {step === 3 && !showPricing && (
                  <p className="mt-2.5 text-center text-[11px] font-medium text-gray-500">
                      {isHoliday
                          ? <>Free <span className="text-gray-300">&middot;</span> No obligation <span className="text-gray-300">&middot;</span> No credit card</>
                          : <>Free <span className="text-gray-300">&middot;</span> No hidden fees <span className="text-gray-300">&middot;</span> Cancel anytime</>}
                  </p>
              )}
            </form>
          </div>
        </div>

        {/* Trust Badges Below Form */}
        {!isFull && (
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6 px-2">
                <a 
                    href="https://share.google/udkA7cxV0VCC39Ag2" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 bg-white shadow-md border border-gray-100 hover:border-star-blue/40 px-3.5 py-1.5 rounded-full transition-colors"
                    title={`View ${BUSINESS_CONFIG.reviewCountDisplay} verified reviews on Google Maps`}
                >
                    <Star className="inline-block shrink-0 align-[-0.125em] h-3 w-3 fill-current text-yellow-400" aria-hidden="true" />
                    <span className="text-[10px] font-bold text-gray-700 hover:text-star-blue uppercase tracking-wider whitespace-nowrap">{BUSINESS_CONFIG.ratingValue} ({BUSINESS_CONFIG.reviewCountDisplay} Reviews)</span>
                </a>
                <div className="flex items-center gap-1.5 bg-white shadow-md border border-gray-100 px-3.5 py-1.5 rounded-full">
                    <ShieldUser className="inline-block shrink-0 align-[-0.125em] h-3 w-3 text-star-blue" aria-hidden="true" />
                    <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">Background-Checked</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white shadow-md border border-gray-100 px-3.5 py-1.5 rounded-full">
                    <ShieldHalf className="inline-block shrink-0 align-[-0.125em] h-3 w-3 text-green-500" aria-hidden="true" />
                    <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">100% Guaranteed</span>
                </div>
            </div>
        )}
      </div>
      
      {/* SUCCESS POPUP OVERLAY */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          >
              <motion.div 
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center relative border-4 border-white"
              >
                  <button 
                      onClick={resetForm} 
                      className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                </button>
                
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-inner animate-zoom-in">
                    <CircleCheck className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
                </div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-2 font-heading">
                    {hasBookedTime ? "Visit Requested!" : "Quote Saved!"}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                    {hasBookedTime ? (
                        <>
                            We have received your request for a walkthrough on:<br/>
                            <strong>{selectedDate ? new Date(selectedDate).toLocaleDateString() : 'Date'} @ {selectedTime}</strong>
                        </>
                    ) : (
                        <>
                            Thanks! We have saved your estimate range.<br/>
                            Our team will text you shortly to answer any questions.
                        </>
                    )}
                    <br/><br/>
                    A confirmation has been sent to <span className="font-bold">{formData.phone}</span>.
                </p>
                
                <div className="space-y-3">
                    <button 
                        onClick={resetForm}
                        className="w-full bg-gradient-to-r from-blue-900 to-blue-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95 hover:-translate-y-0.5"
                    >
                        Awesome, Thanks!
                    </button>
                </div>
              </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StepIndicator: React.FC<{ current: number, num: number, label: string }> = ({ current, num, label }) => {
    const isActive = (current === num) || (current === 5 && num === 4); 
    const isCompleted = current > num && !(current === 5 && num === 4);
    
    return (
        <div className={`flex items-center gap-3 transition-all duration-300 ${isActive ? 'opacity-100 translate-x-1' : 'opacity-60'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${isActive || isCompleted ? 'bg-blue-300 border-blue-300 text-blue-900' : 'bg-transparent border-white/30 text-white'}`}>
                {isCompleted ? <Check className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" /> : num}
            </div>
            <span className="text-sm font-bold tracking-wide text-white">{label}</span>
        </div>
    );
};

// compact: label is visually hidden and the placeholder carries it (used by the holiday theme)
type InputGroupProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  label: string;
  icon?: LucideIcon;
  compact?: boolean;
  className?: string;
};

const InputGroup: React.FC<InputGroupProps> = ({ label, type = "text", icon: Icon, compact = false, className = '', ...props }) => (
  <div className={`flex flex-col group w-full ${compact ? '' : 'mb-3'} ${className}`}>
    <label htmlFor={compact ? props.name : undefined} className={compact ? 'sr-only' : 'text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-wider group-focus-within:text-[#00b4db] transition-colors'}>{label}</label>
    <div className="relative">
        {Icon && (
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <Icon className="inline-block shrink-0 align-[-0.125em] h-[1em] w-[1em]" aria-hidden="true" />
            </div>
        )}
        <input 
          type={type}
          className={`w-full ${Icon ? 'pl-11' : 'pl-4'} pr-4 ${compact ? 'py-4 text-base placeholder-gray-400 border border-gray-200/70' : 'py-3.5 text-sm placeholder-gray-300 border-transparent'} bg-gray-50 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#00b4db]/20 focus:border-[#00b4db] block shadow-sm transition-all focus:bg-white font-semibold touch-manipulation`}
          {...(compact ? { id: props.name } : {})}
          {...props}
        />
    </div>
  </div>
);

const Counter: React.FC<{ label: string, value: number, onMinus: () => void, onPlus: () => void }> = ({ label, value, onMinus, onPlus }) => (
    <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 flex flex-col items-center justify-center hover:border-blue-200 transition-colors">
        <label className="text-[10px] font-bold text-gray-500 uppercase mb-2">{label}</label>
        <div className="flex items-center gap-4">
            <button type="button" onClick={onMinus} className="w-8 h-8 rounded-full bg-white border border-gray-300 text-gray-600 flex items-center justify-center hover:bg-gray-100 active:scale-90 transition-transform touch-manipulation">
                <Minus className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
            </button>
            <span className="text-xl font-black text-gray-900 w-6 text-center">{value}</span>
            <button type="button" onClick={onPlus} className="w-8 h-8 rounded-full bg-white border border-star-blue text-star-blue flex items-center justify-center hover:bg-blue-50 active:scale-90 transition-transform shadow-sm touch-manipulation">
                <Plus className="inline-block shrink-0 align-[-0.125em] h-[10px] w-[10px]" aria-hidden="true" />
            </button>
        </div>
    </div>
);

const PetToggle: React.FC<{ label: string, icon: LucideIcon, active: boolean, onClick: () => void }> = ({ label, icon: Icon, active, onClick }) => (
    <div 
        onClick={onClick}
        className={`flex-1 cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-3 transition-all duration-200 transform active:scale-95 ${active ? 'border-star-blue bg-blue-50 scale-105 shadow-sm' : 'border-gray-200 bg-gray-50 hover:bg-gray-100 hover:border-gray-300'} touch-manipulation`}
    >
        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${active ? 'bg-star-blue text-white' : 'bg-white text-gray-400'}`}>
            <Icon className="inline-block shrink-0 align-[-0.125em] h-5 w-5" aria-hidden="true" />
        </div>
        <span className={`text-sm font-bold ${active ? 'text-star-blue' : 'text-gray-500'}`}>{label}</span>
    </div>
);

export default BookingForm;