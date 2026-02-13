
import React, { useState } from 'react';
import AmenitiesModal from '../components/AmenitiesModal';

const PropertyDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState('SPACE');
  const [isAmenitiesOpen, setIsAmenitiesOpen] = useState(false);
  
  const roomData = [
    {
      id: 'r1',
      title: 'DUPLEX APARTMENT',
      type: 'Apartment Two Bedrooms',
      specs: 'King | 100 sq m | Sleeps 4',
      desc: 'Spacious apartment with one queen size bed and one king size bed, one private bathroom with shower and separate tub. A/C, two desks, one closet, one clothing rack, a kitchenette and a lounge area with TV. This apartment has in total two rooms with open layouts: one room is located on the upper level and one room is located on the ground level.',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 'r2',
      title: 'MASTER ROOM',
      type: 'Private Room with Private Bathroom',
      specs: 'King | 130 sq m | Sleeps 2',
      desc: 'Spacious apartment with one king size bed, ensuite private bathroom, large desk, A/C, wardrobe and an outdoor tub.',
      image: 'https://images.unsplash.com/photo-1512918766755-ee7b17104235?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 'r3',
      title: 'PREMIUM CORNER ROOM ENSUITE',
      type: 'Private Room with Private Bathroom',
      specs: 'King | 80 sq m | Sleeps 2',
      desc: 'Bright corner room with one king size bed, an ensuite private bathroom, tub, desk, A/C and wardrobe.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 'r4',
      title: 'KING ROOM ENSUITE BY THE RIVER',
      type: 'Private Room with Private Bathroom',
      specs: 'King | 45 sq m | Sleeps 2',
      desc: 'Private room with one king size bed, ensuite private bathroom, desk, A/C, wardrobe, and an outdoor tub. Located near the river.',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 'r5',
      title: 'MEZZANINE ROOM WITH PRIVATE BATHROOM',
      type: 'Private Room with Private Bathroom',
      specs: 'King | 40 sq m | Sleeps 2',
      desc: 'Private room with one king size bed, an ensuite private bathroom, tub, A/C, desk and wardrobe.',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 'r6',
      title: 'PREMIUM KING ROOM',
      type: 'Private Room with Private Bathroom',
      specs: 'King | 60 sq m | Sleeps 2',
      desc: 'Private room with one king size bed, an ensuite private bathroom with a bathtub, desk, A/C, and wardrobe.',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 'r7',
      title: 'KING ROOM ENSUITE',
      type: 'Private Room with Private Bathroom',
      specs: 'King | 30 sq m | Sleeps 2',
      desc: 'Private room with one king size bed and ensuite private bathroom, A/C, desk and wardrobe.',
      image: 'https://images.unsplash.com/photo-1512918766755-ee7b17104235?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  return (
    <div className="fade-in bg-[#FAF9F6] min-h-screen">
      {/* Top Banner */}
      <div className="bg-[#BCECE0] py-3 text-center border-b border-black/5">
        <p className="text-[11px] font-bold text-primary uppercase tracking-widest flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-[16px]">local_offer</span>
          10% OFF • FEBRUARY LAST MINUTE DEALS <span className="underline ml-1 cursor-pointer">Learn More</span>
        </p>
      </div>

      {/* Main Title Section */}
      <section className="pt-20 pb-12 px-6 md:px-24 max-w-[1400px] mx-auto">
        <div className="mb-4">
           <span className="text-[11px] font-black text-gray-400 tracking-[0.4em] uppercase">BY UNITED STRANGERS</span>
        </div>
        <h1 className="text-[56px] md:text-[88px] font-serif italic text-primary leading-none tracking-tight mb-8">Bali - Pererenan</h1>
        <div className="flex flex-wrap items-center gap-8 text-[15px] font-medium border-t border-black/5 pt-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px] FILL">star</span>
            <span className="font-black text-primary">4.5</span>
            <span className="text-gray-400">(65 reviews)</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 font-sans font-light">
             <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
             Lush Balinese Villa
             <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
             Surf Village
             <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
             Rice Field Views
          </div>
        </div>
      </section>

      {/* Gallery - Every box has an image */}
      <section className="px-6 md:px-24 max-w-[1400px] mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 aspect-[21/9]">
          <div className="md:col-span-2 md:row-span-2 relative overflow-hidden group rounded-sm shadow-xl">
            <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105" alt="Villa Exterior" />
            <button className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-sm text-[10px] font-condensed font-black uppercase tracking-widest flex items-center gap-3 shadow-2xl border border-black/5">
              <span className="material-symbols-outlined text-lg">grid_view</span> See all photos
            </button>
          </div>
          <div className="overflow-hidden rounded-sm shadow-lg">
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Garden" />
          </div>
          <div className="overflow-hidden rounded-sm shadow-lg">
            <img src="https://images.unsplash.com/photo-1512918766755-ee7b17104235?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Bedroom" />
          </div>
          <div className="overflow-hidden rounded-sm shadow-lg">
            <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Common Area" />
          </div>
          <div className="overflow-hidden rounded-sm shadow-lg relative group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" alt="Gallery" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-primary font-condensed font-black text-4xl uppercase tracking-widest">+22</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <nav className="border-b border-black/5 sticky top-[95px] z-[90] bg-white/95 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 md:px-24 flex gap-12 overflow-x-auto no-scrollbar">
           {['SPACE', 'ROOMS & PRICES', 'EXPERIENCE', 'LOCATION', 'REVIEWS', 'THINGS TO KNOW'].map(tab => (
             <button 
               key={tab} 
               onClick={() => setActiveTab(tab)}
               className={`text-[11px] font-condensed font-black uppercase tracking-[0.2em] py-10 border-b-2 whitespace-nowrap transition-all ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-300 hover:text-primary'}`}
             >
               {tab}
             </button>
           ))}
        </div>
      </nav>

      {/* Space Details */}
      <section className="py-32 px-6 md:px-24 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 border-b border-black/5">
        <div className="space-y-12">
           <div>
              <p className="text-[11px] font-condensed font-black text-gray-400 tracking-[0.4em] uppercase mb-6">THE SPACE</p>
              <h2 className="text-[44px] md:text-[68px] font-serif italic text-primary leading-[1] mb-10 tracking-tight">Open, spacious villa with jungle views</h2>
              <p className="text-xl text-gray-500 font-sans font-light leading-relaxed">
                This is a true Balinese paradise, surrounded by palm trees and rice terraces. The garden and pool area sit at the center of the complex - the perfect outdoor place to workout, relax, or throw a get-together. There's an additional outdoor shelter for organising sound baths, meditations and massages too.
              </p>
           </div>
        </div>

        <div className="space-y-12">
          <h3 className="text-[13px] font-condensed font-black text-primary uppercase tracking-[0.4em] mb-12">What's included</h3>
          <div className="space-y-12">
             <div className="flex gap-8 items-start group">
                <span className="material-symbols-outlined text-primary text-4xl font-light">wifi</span>
                <div className="space-y-2">
                  <h4 className="text-[18px] font-condensed font-black text-primary tracking-tight">High-Speed Wi-Fi - 91 Mbps</h4>
                  <p className="text-[15px] text-gray-400 font-sans font-light leading-relaxed max-w-sm">Reliable, fast internet throughout the house — perfect for calls, coworking, and streaming.</p>
                </div>
             </div>
             <div className="flex gap-8 items-start group">
                <span className="material-symbols-outlined text-primary text-4xl font-light">groups</span>
                <div className="space-y-2">
                  <h4 className="text-[18px] font-condensed font-black text-primary tracking-tight">Community Events</h4>
                  <p className="text-[15px] text-gray-400 font-sans font-light leading-relaxed max-w-sm">Join weekly activities, meet fellow members, and connect with new people wherever you are.</p>
                </div>
             </div>
          </div>
          <button 
            onClick={() => setIsAmenitiesOpen(true)}
            className="bg-black text-white px-10 py-5 rounded-full font-condensed font-black uppercase tracking-widest text-[11px] hover:bg-primary transition-all shadow-2xl mt-8"
          >
            SHOW ALL 12 AMENITIES
          </button>
        </div>
      </section>

      {/* Rooms Listing */}
      <section className="py-32 px-6 md:px-24 max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-24">
           <div className="space-y-4">
              <h2 className="text-[56px] md:text-[88px] font-serif italic text-primary leading-none tracking-tight">Rooms</h2>
              <div className="flex items-center gap-3 text-gray-400">
                <span className="material-symbols-outlined text-2xl font-light">apartment</span>
                <span className="text-[13px] font-bold font-sans uppercase tracking-widest">1 Apartment with Two Bedrooms | 11 Private Rooms with Private Bathroom</span>
              </div>
           </div>
        </div>

        {/* Room Booking Widget */}
        <div className="bg-[#EAE8E4]/30 border border-black/5 p-6 rounded-sm mb-32 flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-black/5 shadow-sm">
           <div className="flex-1 w-full px-8 py-4 flex items-center gap-6 cursor-pointer">
              <span className="material-symbols-outlined text-gray-400">calendar_month</span>
              <span className="text-[14px] font-sans font-bold text-gray-300">Add dates</span>
              <span className="material-symbols-outlined text-gray-300 mx-4">arrow_forward</span>
              <span className="text-[14px] font-sans font-bold text-gray-300">Add dates</span>
           </div>
           <div className="flex-1 w-full px-8 py-4 flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-6">
                <span className="material-symbols-outlined text-gray-400">person</span>
                <span className="text-[14px] font-sans font-bold text-gray-600">One guest</span>
              </div>
              <span className="material-symbols-outlined text-gray-300">expand_more</span>
           </div>
        </div>

        {/* Detailed Rooms */}
        <div className="space-y-40">
           {roomData.map((room) => (
             <div key={room.id} className="flex flex-col group">
                <div className="relative aspect-[16/8] overflow-hidden rounded-sm mb-16 shadow-2xl bg-gray-100">
                   <img src={room.image} className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105" alt={room.title} />
                   <div className="absolute top-1/2 -translate-y-1/2 left-8 right-8 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-xl"><span className="material-symbols-outlined text-primary">chevron_left</span></button>
                      <button className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-xl"><span className="material-symbols-outlined text-primary">chevron_right</span></button>
                   </div>
                   <div className="absolute bottom-8 left-0 w-full flex justify-center gap-2">
                      {[...Array(10)].map((_, i) => <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/30'}`} />)}
                   </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                   <div className="space-y-8">
                      <div className="flex justify-between items-start">
                         <div className="space-y-2">
                            <h3 className="text-4xl md:text-5xl font-condensed font-black text-primary uppercase tracking-tight">{room.title}</h3>
                            <p className="text-[13px] font-bold text-gray-400 uppercase tracking-[0.2em]">{room.type}</p>
                         </div>
                         <button className="p-3 border border-black/5 rounded-sm hover:bg-gray-50 transition-colors"><span className="material-symbols-outlined text-gray-400">shopping_bag</span></button>
                      </div>
                      <div className="flex gap-10 items-center border-y border-black/5 py-6">
                         <div className="flex items-center gap-3 text-[11px] font-black font-condensed text-gray-400 tracking-widest">
                            <span className="material-symbols-outlined text-lg">king_bed</span> {room.specs.split('|')[0]?.trim() || 'KING'}
                         </div>
                         <div className="flex items-center gap-3 text-[11px] font-black font-condensed text-gray-400 tracking-widest">
                            <span className="material-symbols-outlined text-lg">crop_free</span> {room.specs.split('|')[1]?.trim() || ''}
                         </div>
                         <div className="flex items-center gap-3 text-[11px] font-black font-condensed text-gray-400 tracking-widest">
                            <span className="material-symbols-outlined text-lg">groups</span> {room.specs.split('|')[2]?.trim() || ''}
                         </div>
                      </div>
                      <p className="text-[17px] text-gray-500 font-sans font-light leading-relaxed">
                        {room.desc}
                      </p>
                   </div>

                   <div className="lg:text-right space-y-8 pt-12 md:pt-0">
                      <button className="w-full md:w-auto bg-white border border-black px-16 py-4 rounded-full text-[11px] font-condensed font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-lg">
                         Select Dates
                      </button>
                      <p className="text-[13px] text-gray-400 font-sans font-medium">Select dates to see availability and detailed pricing</p>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Member Discount Banner */}
        <div className="mt-40 bg-[#D1D8DB]/40 border border-black/5 p-12 md:p-20 rounded-sm flex flex-col md:flex-row items-center justify-between gap-12 shadow-sm">
           <div className="space-y-4">
              <p className="text-[13px] font-condensed font-black text-primary uppercase tracking-[0.4em]">STAY LONGER, <span className="italic font-serif normal-case text-primary/40">SAVE MORE</span></p>
              <p className="text-xl text-gray-500 font-sans font-light max-w-2xl leading-relaxed">
                Members save <span className="font-black text-primary">15% on trips of 7+ nights, 30% on 30+ night trips and 35% on 60+ night trips.</span>
              </p>
           </div>
           <button className="bg-primary text-white px-12 py-4 rounded-full font-condensed font-black uppercase tracking-widest text-[11px] hover:scale-105 transition-all shadow-xl whitespace-nowrap">
              Explore Membership
           </button>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-40 bg-[#F2EFE6]/30 border-y border-black/5">
         <div className="max-w-[1400px] mx-auto px-6 md:px-24 text-center">
            <div className="mb-24 space-y-6">
               <p className="text-[11px] font-condensed font-black text-gray-400 tracking-[0.4em] uppercase">EXPERIENCE</p>
               <h2 className="text-[56px] md:text-[88px] font-serif italic text-primary leading-none tracking-tight">Island Life in Bali</h2>
               <p className="text-xl text-gray-500 font-sans font-light">What island life is all about</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="text-left space-y-8 group">
                  <div className="aspect-square overflow-hidden rounded-sm shadow-2xl">
                     <img src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Surf" />
                  </div>
                  <div className="space-y-4">
                     <p className="text-[11px] font-condensed font-black text-gray-400 tracking-[0.3em] uppercase">MOVE + PLAY</p>
                     <h4 className="text-3xl font-condensed font-black uppercase text-primary">SUNSET SURF AT ECHO BEACH</h4>
                     <p className="text-lg text-gray-500 font-sans font-light leading-relaxed">A post-work paddle out beats traffic any day.</p>
                  </div>
               </div>
               <div className="text-left space-y-8 group">
                  <div className="aspect-square overflow-hidden rounded-sm shadow-2xl">
                     <img src="https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Scooter" />
                  </div>
                  <div className="space-y-4">
                     <p className="text-[11px] font-condensed font-black text-gray-400 tracking-[0.3em] uppercase">EXPLORE OUTDOORS</p>
                     <h4 className="text-3xl font-condensed font-black uppercase text-primary">SCOOTER RIDE TO CEMAGI</h4>
                     <p className="text-lg text-gray-500 font-sans font-light leading-relaxed">Just a 10-minute ride to sea fields, ideal for a quick mental break between calls.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Location / Oasis Section */}
      <section className="py-48 px-6 md:px-24 bg-[#FAF9F6] text-center border-b border-black/5">
         <div className="max-w-4xl mx-auto space-y-12">
            <p className="text-[11px] font-condensed font-black text-gray-400 tracking-[0.4em] uppercase">LOCATION</p>
            <h2 className="text-[48px] md:text-[76px] font-serif italic text-primary leading-tight tracking-tight">Green oasis, close to Canggu</h2>
            <p className="text-2xl text-gray-500 font-sans font-light leading-relaxed">
              This Space is located in Pererenan, a quiet village in Canggu. There are plenty of local warungs, cafes, spas and small supermarkets within walking distance of the house. You can reach Pererenan Beach by scooter in under 5 minutes.
            </p>
            <button className="text-primary font-condensed font-black uppercase tracking-widest text-[12px] border-b-2 border-primary pb-1 flex items-center gap-3 mx-auto hover:opacity-70 transition-all">
              Read more <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
         </div>
      </section>

      <div className="h-40 bg-white"></div>

      {/* Amenities Modal Overlay */}
      <AmenitiesModal 
        isOpen={isAmenitiesOpen} 
        onClose={() => setIsAmenitiesOpen(false)} 
      />
    </div>
  );
};

export default PropertyDetails;
