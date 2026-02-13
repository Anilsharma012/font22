
import React, { useState, useEffect, useRef } from 'react';
import { SIGNATURE_LOCATIONS, CURATED_LOCATIONS } from '../constants';

interface HomeProps {
  onPropertyClick: () => void;
  onBecomeMemberClick: () => void;
  onExploreAllClick: () => void;
  onViewDealClick: () => void;
}

const OFFERS = [
  {
    id: 1,
    title: "GET EXTRA CREDIT",
    description: "$50 for our restaurants and bars when you book.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",
    btn1: "BOOK NOW",
    btn2: "VIEW OFFER",
    overlayText: "EXTRA CREDIT"
  },
  {
    id: 2,
    title: "ACE MEMBER RATE",
    description: "Join the United Strangers Fan Club for up to 10% off stays and 15% off the Shop.",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800&auto=format&fit=crop",
    btn1: "SIGN UP",
    btn2: "VIEW OFFER",
    overlayText: "FAN CLUB"
  },
  {
    id: 3,
    title: "MAKE IT LAST",
    description: "Book a stay over 2 nights or more and receive up to 30% off.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
    btn1: "BOOK NOW",
    btn2: "VIEW OFFER",
    overlayText: "MAKE IT LAST"
  },
  {
    id: 4,
    title: "PAY NOW AND SAVE",
    description: "Book a pre-paid stay at least 2 weeks in advance and receive up to 20% off.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop",
    btn1: "BOOK NOW",
    btn2: "VIEW OFFER",
    overlayText: "PRE-PAY"
  },
  {
    id: 5,
    title: "WEEK DAZE",
    description: "Book 2 nights between Sunday and Thursday and get up to 20% off.",
    image: "https://images.unsplash.com/photo-1512918766755-ee7b17104235?q=80&w=800&auto=format&fit=crop",
    btn1: "BOOK NOW",
    btn2: "VIEW OFFER",
    overlayText: "WEEK DAZE"
  }
];

const Home: React.FC<HomeProps> = ({ onPropertyClick, onBecomeMemberClick, onExploreAllClick, onViewDealClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="fade-in bg-primary">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-primary overflow-hidden flex flex-col items-center justify-center">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-40">
          <source src="https://cdn.coverr.co/videos/coverr-walking-around-the-city-7679/1080p.mp4" type="video/mp4" />
        </video>
        
        <div className="relative z-10 text-center px-6 max-w-[1000px] w-full">
          <h1 className="text-white hero-zoom mb-8">
            WORK ANYWHERE.<br/>
            <span>LIVE DIFFERENTLY.</span>
          </h1>
          <p className="font-condensed font-black uppercase tracking-ace-wide text-[10px] text-white/40 border-t border-white/5 pt-10 mx-auto max-w-sm">
            EDITORIAL HOSPITALITY FOR THE GLOBAL CREATIVE CLASS
          </p>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
          <span className="material-symbols-outlined text-white text-3xl">expand_more</span>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 md:py-48 bg-primary px-6 border-b border-white/5">
        <div className="max-w-[900px] mx-auto text-center">
          <h2 className="quote-style mb-12 px-4 md:px-12">
            designed for those who don't just travel, but live everywhere.
          </h2>
          <div className="w-12 h-px bg-white/10 mx-auto mb-12"></div>
          <p className="text-sm md:text-[16px] font-sans font-light text-white/30 max-w-lg mx-auto leading-relaxed tracking-wide">
            United Strangers offers a curated selection of signature houses and local stays optimized for deep work and genuine connection.
          </p>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="py-24 bg-primary">
        <div className="px-6 md:px-24 mb-16">

    <span className="block text-[16px] uppercase tracking-[0.2em] font-semibold text-white/30">
      COLLECTION 2026
    </span>

    <h2 className="text-[95px] font-condensed leading-[110px] font- uppercase tracking-[-0.02em] text-white">
      OUR HOUSES.
    </h2>

  </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {SIGNATURE_LOCATIONS.map((loc) => (
            <div key={loc.id} onClick={onPropertyClick} className="group cursor-pointer flex flex-col bg-secondary/30">
              <div className="aspect-[3/4] overflow-hidden grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000">
                <img src={loc.image} alt={loc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2.5s]" />
              </div>
              <div className="p-8 md:p-12 flex-1 flex flex-col justify-between group-hover:bg-white transition-colors duration-700">
                <div className="space-y-4">
                  <span className="font-condensed font-black uppercase tracking-widest text-[9px] text-white/20 group-hover:text-black/30 block transition-colors">{loc.city}</span>
                  <h3 className="font-condensed font-[900] tracking-ace-tightest leading-[1.0] text-3xl md:text-4xl uppercase text-white group-hover:text-black transition-colors">{loc.name}</h3>
                </div>
                <div className="mt-10">
                  <span className="text-[9px] font-condensed font-black uppercase tracking-widest border-b border-white/10 group-hover:border-black/20 text-white/50 group-hover:text-black transition-colors pb-1.5">Visit House</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFFERS Section */}
      <section className="py-24 px-6 md:px-12 bg-[#F3F3F3] border-t border-black/5 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <h2 className="text-7xl md:text-8xl font-condensed font-5rem font-black text-black m-0 font-wweight  uppercase tracking-tight">OFFERS</h2>
              <p className="text-[15px]  font-condensed text-black/60 font-sans font-medium pb-2">Available at most United Strangers locations.</p>
            </div>
            <button className="flex items-center gap-2 group">
              <span className="text-[15px] font-condensed font-black uppercase tracking-widest text-black/60 group-hover:text-black transition-colors">SEE ALL OFFERS</span>
              <span className="material-symbols-outlined text-[18px] text-black/40 group-hover:text-black group-hover:translate-x-1 transition-all">arrow_forward</span>
            </button>
          </div>

          <div className="relative group/carousel">
            <button 
              onClick={() => scroll('left')}
              className="absolute left-[-20px] top-[150px] z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border border-black/5 opacity-0 group-hover/carousel:opacity-100 transition-opacity hidden md:flex"
            >
              <span className="material-symbols-outlined text-black">arrow_back</span>
            </button>
            <button 
              onClick={() => scroll('right')}
              className="absolute right-[-20px] top-[150px] z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border border-black/5 opacity-0 group-hover/carousel:opacity-100 transition-opacity hidden md:flex"
            >
              <span className="material-symbols-outlined text-black">arrow_forward</span>
            </button>

            <div 
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8"
            >
              {OFFERS.map((offer) => (
                <div key={offer.id} className="min-w-[300px] md:min-w-[380px] snap-start flex flex-col">
                  <div className="relative aspect-square  overflow-hidden mb-6 bg-gray-200">
                    <img src={offer.image} alt={offer.title} className="w-full h-full object-cover grayscale brightness-75" />
                    <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                       <h4 className="text-white font-condensed font-black text-5xl md:text-6xl leading-[0.9] uppercase tracking-tighter drop-shadow-2xl">
                          {offer.overlayText}
                       </h4>
                    </div>
                  </div>
                  <div className="space-y-3 mb-8 flex-1">
                    <h5 className="text-[30px] font-condensed font-black text-black uppercase tracking-tight leading-none">{offer.title}</h5>
                    <p className="text-[13px] text-black/60 font-sans leading-relaxed pr-4">{offer.description}</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-black text-white py-3.5 text-[15px] font-condensed font-black uppercase tracking-widest hover:bg-black/80 transition-colors">
                      {offer.btn1}
                    </button>
                    <button className="flex-1 border border-black text-black py-3.5 text-[15px] font-condensed font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                      {offer.btn2}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY UNITED STRANGERS Section */}
      <section className="py-24 px-6 md:px-12 bg-[#FAF9F6] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <h2 className="text-6xl font-condensed md:text-8xl text-black font-black  uppercase tracking-tight">Why United Strangers?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-8 group">
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gray-200 shadow-lg">
                <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Flexible Stays" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[17px] font-condensed font-black text-primary uppercase tracking-[0.25em]">FLEXIBLE STAYS, AMAZING DESTINATIONS</h3>
              </div>
            </div>
            <div className="space-y-8 group">
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gray-200 shadow-lg">
                <img src="https://images.unsplash.com/photo-1583997051654-7fdfafc975b9?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Barcelona Stays" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[17px] font-condensed font-black text-primary uppercase tracking-[0.25em]">BUILT FOR DEEP WORK & CONNECTION</h3>
              </div>
            </div>
            <div className="space-y-8 group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-gray-200 shadow-lg">
                <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Yoga Routine" />
                <div className="absolute top-4 left-4 bg-primary text-white p-1.5 flex items-center justify-center shadow-md">
                   <span className="material-symbols-outlined text-[15px]">brain</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-[17px] font-condensed font-black text-primary uppercase tracking-[0.25em]">KEEP YOUR ROUTINE, CHANGE THE VIEW</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP OVERVIEW SECTION - Matched to Screenshot */}
      <section className="py-32 px-6 md:px-24 bg-[#FAF9F6] border-t border-black/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
               <div>
                 <h2 className="text-6xl font-condensed md:text-8xl text-black font-black  uppercase tracking-tight">For people who live<br/>everywhere.</h2>
                 <p className="text-sm text-gray-500 font-sans font-light leading-relaxed max-w-sm">
                   The only Membership for remote workers around the world, whether you're travelling or in your home city.
                 </p>
               </div>
               
               <div className="space-y-6">
                 {[
                   { icon: 'check_box_outline_blank', text: 'ACCESS MEMBERS ONLY LOCATIONS' },
                   { icon: 'star_outline', text: '1 WEEK FREE IN NEW DESTINATIONS' },
                   { icon: 'bolt', text: '50% OFF FLASH SALES' },
                   { icon: 'account_balance_wallet', text: 'EARN CREDITS WITH EVERY STAY' },
                   { icon: 'flight', text: '40% OFF EXTENDED STAYS' },
                   { icon: 'calendar_today', text: 'NEW MEMBER MIXER EVERY MONTH' },
                   { icon: 'work_outline', text: 'JOB & SUBLETS BOARD' },
                   { icon: 'card_giftcard', text: 'EXCLUSIVE LIFESTYLE PERKS' }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-gray-400 text-[18px]">{item.icon}</span>
                      <span className="text-[16px] font-condensed font-black text-gray-500 uppercase tracking-[0.2em]">{item.text}</span>
                   </div>
                 ))}
               </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start lg:justify-end">
               {/* Yearly Card */}
               <div className="bg-white border border-black p-10 space-y-8 max-w-[280px] shadow-sm">
                  <div className="flex justify-between items-start">
                     <div className="bg-black text-white p-2 rounded-sm"><span className="material-symbols-outlined text-[18px]">adjust</span></div>
                     <div className="text-right">
                        <span className="block text-[12px] font-black uppercase tracking-widest text-primary">YEARLY</span>
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Membership</span>
                     </div>
                  </div>
                  <div className="text-right">
                     <span className="text-3xl font-condensed font-black text-primary">$199</span>
                     <span className="block text-[9px] text-gray-400 uppercase font-bold">Per year</span>
                  </div>
                  <p className="text-[12px] text-gray-400 font-sans font-light leading-relaxed">A flexible way to join Outsite. Perfect for trying the lifestyle or planning a year of travel — renew only when you're ready.</p>
                  <button className="w-full bg-black text-white py-3 rounded-full text-[12px] font-condensed font-black uppercase tracking-widest">Apply now</button>
               </div>

               {/* Lifetime Card */}
               <div className="bg-white border border-black p-10 space-y-8 max-w-[280px] shadow-sm">
                  <div className="flex justify-between items-start">
                     <div className="bg-[#EAE7DD] text-primary p-2 rounded-sm"><span className="material-symbols-outlined text-[18px]">stars</span></div>
                     <div className="text-right">
                        <span className="block text-[12px] font-black uppercase tracking-widest text-primary">LIFETIME</span>
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Membership</span>
                     </div>
                  </div>
                  <div className="text-right">
                     <span className="text-3xl font-condensed font-black text-primary">$999</span>
                     <span className="block text-[9px] text-gray-400 uppercase font-bold">Billed once</span>
                  </div>
                  <p className="text-[12px] text-gray-400 font-sans font-light leading-relaxed">One payment, forever access. Built for committed remote workers and travelers who want Outsite to always be part of their journey.</p>
                  <button className="w-full bg-black text-white py-3 rounded-full text-[12px] font-condensed font-black uppercase tracking-widest">Apply now</button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION - Natalie C. Card */}
      <section className="py-24 px-6 md:px-24 bg-[#FAF9F6] flex justify-center">
         <div className="max-w-[800px] w-full bg-white border border-black/5 p-8 md:p-12 flex flex-col md:flex-row gap-10 shadow-sm relative z-10">
            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-sm overflow-hidden">
               <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Natalie C." />
            </div>
            <div className="space-y-6">
               <p className="text-[14px] text-gray-600 font-sans italic leading-relaxed">
                 "I've stayed at Outsite all over the world and whether traveling for work or for fun, Outsite is always my first choice for accommodations. The experiences that happen at Outsite and connections made with other members just aren't possible at a hotel or Airbnb. One of those things you just have to experience for yourself to truly appreciate."
               </p>
               <div>
                 <p className="text-[14px] font-condensed font-black text-primary uppercase tracking-widest">NATALIE C.</p>
                 <p className="text-[11px] text-gray-400 font-sans">Product Marketing Consultant</p>
               </div>
            </div>
         </div>
      </section>

      {/* LARGE LANDSCAPE IMAGE */}
      <section className="w-full h-[60vh] md:h-[75vh] overflow-hidden relative">
         <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Nature backdrop" />
      </section>

      {/* PERFORMANCE STATS SECTION */}
      <section className="py-32 px-6 md:px-24 bg-[#FAF9F6] border-b border-black/5">
         <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/10">
            <div className="py-12 md:py-0 md:px-12 text-center space-y-4">
               <h3 className="text-6xl md:text-7xl font-condensed font-black text-primary tracking-tight">$350</h3>
               <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Average Saving per Booking</p>
            </div>
            <div className="py-12 md:py-0 md:px-12 text-center space-y-4">
               <h3 className="text-6xl md:text-7xl font-condensed font-black text-primary tracking-tight">21,349</h3>
               <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Stays hosted by Outsite</p>
            </div>
         </div>
      </section>

      {/* Our Deals Section */}
      <section className="py-32 px-6 md:px-24 bg-[#FAF9F6] flex flex-col items-center border-t border-black/5">
        <div className="max-w-4xl w-full text-center mb-20">
          <h2 className="text-6xl font-condensed md:text-8xl text-black font-black  uppercase tracking-tight">Our Deals</h2>
          <p className="text-[15px] text-gray-500 font-sans font-light tracking-wide">Exclusive offers for Outsite Members, updated monthly.</p>
        </div>

        <div className="max-w-[800px] w-full group cursor-pointer" onClick={onViewDealClick}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-gray-200 shadow-xl mb-12">
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Featured Deal" />
            <div className="absolute top-8 left-8 bg-[#BCECE0] px-4 py-2 flex items-center gap-2 rounded-sm shadow-lg">
               <div className="w-1.5 h-1.5 rounded-full bg-primary" />
               <span className="text-[10px] font-condensed font-black uppercase tracking-widest text-primary leading-none">10% OFF</span>
            </div>
          </div>

          <div className="text-left space-y-4 px-4">
            <div className="space-y-1.5">
              <h3 className="text-[19px] font-condensed font-black text-primary uppercase tracking-[0.15em],tight leading-tight">LAST MINUTE DEALS - FEBRUARY 2026</h3>
              <p className="text-[14px] font-sans text-gray-500 font-medium tracking-tight">10% Off • February Last Minute Deals</p>
            </div>
            <p className="text-[13px] text-gray-400 font-sans italic font-light tracking-wide">Book by Feb 20, 2026</p>
            
            <div className="pt-10">
              <button className="w-full py-4 border border-black rounded-full text-[15px] font-condensed font-black uppercase tracking-widest text-black hover:bg-black hover:text-white transition-all shadow-sm">View deal</button>
            </div>
          </div>
        </div>
      </section>

      {/* Stay in the loop Section */}
      <section className="py-40 px-6 bg-[#FAF9F6] border-t border-black/5">
        <div className="max-w-xl mx-auto flex flex-col items-center">
          <div className="text-center space-y-6 mb-20">
            <span className="text-[15px] font-condensed font-black text-gray-400 tracking-[0.4em] uppercase">WANT TO LEARN MORE?</span>
            <h2 className="text-6xl font-condensed md:text-8xl text-black font-black  uppercase tracking-tight">Stay in the loop</h2>
            <p className="text-[15px] text-gray-500 font-sans font-light tracking-tight max-w-xs mx-auto">Stay updated with our latest launches and deals</p>
          </div>

          <form className="w-full max-w-[420px] space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-3">
              <label className="text-[12px] font-sans font-black text-gray-400 uppercase tracking-widest ml-1 text-black">First Name</label>
              <input type="text" className="w-full bg-[#F9F7F2] border border-gray-200 py-4 px-6 focus:ring-1 focus:ring-primary rounded-sm outline-none font-sans text-sm shadow-inner text-black" />
            </div>
            <div className="space-y-3">
              <label className="text-[12px] font-sans font-black text-gray-400 uppercase tracking-widest ml-1 text-black">Email</label>
              <input type="email" className="w-full bg-[#F9F7F2] border border-gray-200 py-4 px-6 focus:ring-1 focus:ring-primary rounded-sm outline-none font-sans text-sm shadow-inner text-black" />
            </div>
            <div className="pt-8">
              <button type="button" className="w-full py-5 border border-black rounded-full text-[14px] font-condensed font-black uppercase tracking-[0.2em] text-black hover:bg-black hover:text-white transition-all shadow-xl active:scale-95">Sign up</button>
            </div>
          </form>
        </div>
      </section>
      
      <div className="h-20 bg-primary"></div>
    </div>
  );
};

export default Home;
