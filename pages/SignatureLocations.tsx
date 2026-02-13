import React from 'react';

interface SignatureLocationsProps {
  onVisitHouseClick: () => void;
  onExploreClick: () => void;
}

const SignatureLocations: React.FC<SignatureLocationsProps> = ({ onVisitHouseClick, onExploreClick }) => {
  const inclusions = [
    { icon: 'star', text: 'DESIGNED & OPERATED BY UNITED STRANGERS' },
    { icon: 'bed', text: 'COMFORTABLE PRIVATE ROOMS, STUDIOS OR APARTMENTS' },
    { icon: 'groups', text: 'WEEKLY COMMUNITY ACTIVITY' },
    { icon: 'chat_bubble_outline', text: 'LOCAL COMMUNITY MANAGER' },
    { icon: 'wifi', text: 'FAST WIFI AND WORKSPACE' },
    { icon: 'restaurant', text: 'KITCHEN ON-SITE' },
    { icon: 'location_on', text: 'BEAUTIFUL DESTINATIONS' },
    { icon: 'pool', text: 'SHARED AMENITIES LIKE POOLS, TERRACES AND/OR A GYM.' },
  ];

  return (
    <div className="fade-in bg-[#FAF9F6] min-h-screen">
      {/* Header Section */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="mb-6">
          <h1 className="text-[50px] md:text-[90px] font-serif italic text-primary mt-4 normal-case leading-[0.9] tracking-tighter">Locations</h1>
        </div>
        <p className="text-gray-500 text-[14px] md:text-[16px] max-w-2xl mx-auto mb-10 leading-relaxed font-sans font-medium">
          United Strangers-designed and operated locations for consistent comfort, community, and workspace quality.
        </p>
        <button 
          onClick={onExploreClick}
          className="bg-[#1A1A1A] text-white px-10 py-4 rounded-full text-[11px] font-condensed font-black uppercase tracking-widest hover:bg-black transition shadow-xl"
        >
          EXPLORE LOCATIONS
        </button>
      </section>

      {/* Main Hero Gallery - Clickable Images */}
      <section className="w-full relative group flex flex-col md:flex-row h-[500px] md:h-[680px]">
        {/* Left: Lisbon */}
        <div 
          className="flex-1 relative overflow-hidden cursor-pointer group/item" 
          onClick={onVisitHouseClick}
        >
          <img 
            src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop" 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover/item:scale-105" 
            alt="Lisbon - Cais do Sodre" 
          />
          <div className="absolute bottom-10 left-10 text-white drop-shadow-lg pointer-events-none">
            <h3 className="font-condensed font-black text-[13px] uppercase tracking-[0.2em]">LISBON - CAIS DO SODRE</h3>
          </div>
          {/* Navigation Arrow Left */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            <span className="material-symbols-outlined text-primary text-xl">chevron_left</span>
          </div>
        </div>

        {/* Right: Puerto Rico */}
        <div 
          className="flex-1 relative overflow-hidden cursor-pointer group/item" 
          onClick={onVisitHouseClick}
        >
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop" 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover/item:scale-105" 
            alt="Puerto Rico - Aguadilla" 
          />
          <div className="absolute bottom-10 left-10 text-white drop-shadow-lg pointer-events-none">
            <h3 className="font-condensed font-black text-[13px] uppercase tracking-[0.2em]">PUERTO RICO - AGUADILLA</h3>
          </div>
          {/* Navigation Arrow Right */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            <span className="material-symbols-outlined text-primary text-xl">chevron_right</span>
          </div>
        </div>
      </section>

      {/* What Makes a Property Signature? Section */}
      <section className="py-32 px-6 md:px-24 max-w-[1400px] mx-auto">
        <h2 className="text-5xl md:text-7xl font-serif text-primary text-center mb-24 italic normal-case tracking-tight">What Makes a Property Signature?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
           <div className="space-y-12">
              {inclusions.map((item, i) => (
                <div key={i} className="flex items-center gap-8 group">
                   <span className="material-symbols-outlined text-primary text-2xl font-light shrink-0">{item.icon}</span>
                   <span className="text-[13px] md:text-[15px] font-bold text-primary/80 uppercase tracking-[0.15em] font-sans group-hover:text-primary transition-colors">{item.text}</span>
                </div>
              ))}
           </div>
           <div className="grid grid-cols-1 gap-6">
              <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200" className="w-full h-full object-cover" alt="Member experience" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                 <div className="aspect-square overflow-hidden rounded-sm shadow-xl">
                    <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=600" className="w-full h-full object-cover" alt="Community" />
                 </div>
                 <div className="aspect-square overflow-hidden rounded-sm shadow-xl">
                    <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=600" className="w-full h-full object-cover" alt="Workspace" />
                 </div>
              </div>
           </div>
        </div>
      </section>

      <div className="h-40 bg-white"></div>
    </div>
  );
};

export default SignatureLocations;