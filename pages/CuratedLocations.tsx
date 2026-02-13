import React from 'react';

interface CuratedLocationsProps {
  onExploreClick: () => void;
  onLocationClick?: () => void;
}

const CuratedLocations: React.FC<CuratedLocationsProps> = ({ onExploreClick, onLocationClick }) => {
  const row1 = [
    { city: 'Cape Town', name: 'Green Point', img: 'https://images.unsplash.com/photo-1582719478237-c26ad0d60c41?q=80&w=800' },
    { city: 'Sri Lanka', name: 'Weligama', img: 'https://images.unsplash.com/photo-1506461883276-5d4a3ef5f073?q=80&w=800' },
    { city: 'Cape Town', name: 'Camps Bay', img: 'https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?q=80&w=800' },
    { city: 'Sofia', name: 'Vitosha', img: 'https://images.unsplash.com/photo-1563289053-5296062f8d42?q=80&w=800' }
  ];

  return (
    <div className="fade-in bg-[#FAF9F6] min-h-screen">
      {/* Header Section */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="mb-4">
          <span className="font-display italic text-gray-500 text-xl tracking-[0.2em] uppercase">Curated</span>
          <h1 className="text-7xl md:text-[8rem] font-serif italic text-primary mt-2 normal-case tracking-tighter leading-none">Locations</h1>
        </div>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-10 leading-relaxed font-sans font-light">
          Independently operated stays, curated by Outsite for quality, comfort, and remote work.
        </p>
        <button 
          onClick={onExploreClick}
          className="bg-black text-white px-12 py-4 rounded-full text-[13px] font-condensed font-black uppercase tracking-widest hover:bg-primary transition shadow-xl"
        >
          Explore Locations
        </button>
      </section>

      {/* Slider Gallery */}
      <section className="px-6 md:px-0 mb-32 relative">
         <div className="flex gap-4 overflow-x-auto no-scrollbar pb-10 px-6 snap-x">
            {row1.map((loc, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[500px] snap-start group cursor-pointer" onClick={onLocationClick}>
                <div className="aspect-[16/11] rounded-sm overflow-hidden mb-4 relative shadow-lg">
                  <img src={loc.img} alt={loc.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-6 left-6 text-white font-sans font-bold text-xs uppercase tracking-widest drop-shadow-md">{loc.city} - {loc.name}</div>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* What Makes a Property Curated? */}
      <section className="py-24 px-6 md:px-24 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-6xl md:text-8xl font-serif italic text-primary mb-24 normal-case">What Makes a Property Curated?</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
               {[
                 { icon: 'public', text: 'LOCATED IN A REMOTE WORK HUB' },
                 { icon: 'wifi', text: 'FAST WIFI AND WORKSPACE' },
                 { icon: 'bed', text: 'COMFORTABLE PRIVATE ROOMS OR APARTMENTS' },
                 { icon: 'groups', text: 'COMMUNITY ACTIVITIES' },
                 { icon: 'pool', text: 'SHARED AMENITIES LIKE POOLS, TERRACES OR GYMS' },
                 { icon: 'restaurant', text: 'KITCHEN AND/OR F&B ON-SITE' }
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-8 group">
                    <span className="material-symbols-outlined text-gray-400 text-3xl group-hover:text-primary transition-colors">{item.icon}</span>
                    <span className="text-[13px] md:text-[15px] font-bold text-primary/80 uppercase tracking-[0.15em] font-sans group-hover:text-primary">{item.text}</span>
                 </div>
               ))}
            </div>
            
            <div className="space-y-12">
               <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000" className="w-full h-full object-cover" alt="Singapore" />
                  <div className="absolute bottom-8 left-8 text-white font-sans font-bold text-xs uppercase tracking-widest">singapore-alma-house</div>
               </div>
               <div className="w-[80%] ml-auto -mt-32 relative z-10 aspect-square overflow-hidden rounded-sm border-[12px] border-white shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=600" className="w-full h-full object-cover" alt="Phone Booth" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-40 px-6 bg-[#FAF9F6] text-center border-y border-black/5">
        <h2 className="text-5xl md:text-7xl font-serif italic text-primary mb-24 normal-case tracking-tight">What You Get with Outsite Curated</h2>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24">
           <div className="space-y-8">
              <div className="h-[1px] w-full bg-black/10"></div>
              <h3 className="text-[15px] font-condensed font-black uppercase tracking-widest">EVERYTHING IN ONE PLACE</h3>
              <p className="text-gray-500 font-sans font-light leading-relaxed">
                Manage all your bookings, perks, and payments from a single Outsite account.
              </p>
              <div className="h-[1px] w-full bg-black/10"></div>
           </div>
           <div className="space-y-8">
              <div className="h-[1px] w-full bg-black/10"></div>
              <h3 className="text-[15px] font-condensed font-black uppercase tracking-widest">DISCOUNTED RATES</h3>
              <p className="text-gray-500 font-sans font-light leading-relaxed">
                Enjoy exclusive rates you won’t find on other booking sites or platforms.
              </p>
              <div className="h-[1px] w-full bg-black/10"></div>
           </div>
           <div className="space-y-8">
              <div className="h-[1px] w-full bg-black/10"></div>
              <h3 className="text-[15px] font-condensed font-black uppercase tracking-widest">ACCUMULATE REWARDS</h3>
              <p className="text-gray-500 font-sans font-light leading-relaxed">
                Earn credits every time you stay and use them toward your next adventure with Outsite.
              </p>
              <div className="h-[1px] w-full bg-black/10"></div>
           </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-40 px-6 bg-white">
        <div className="max-w-4xl mx-auto bg-[#FAF9F6] border border-black/5 p-12 md:p-24 rounded-sm shadow-sm text-center space-y-12">
           <p className="text-xl md:text-2xl text-gray-600 font-serif italic leading-relaxed">
             "Outsite has completely changed the way I travel and work. The spaces are beautiful, comfortable, and always in walkable neighbourhoods, but what really makes it special is the community. I’ve met people from all over the world who actually get the remote-work lifestyle. The WiFi is reliable, the houses are clean, and there’s always this perfect balance of productivity and social connection. Every time I stay with Outsite, it feels like coming home in a different part of the world."
           </p>
           <div>
             <h4 className="text-[18px] font-condensed font-black uppercase tracking-widest text-primary">Devon</h4>
             <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Software Engineer</p>
           </div>
        </div>
      </section>

      <div className="h-20 bg-white"></div>
    </div>
  );
};

export default CuratedLocations;