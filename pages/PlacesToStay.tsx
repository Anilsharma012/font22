import React, { useState } from 'react';

interface Property {
  id: number;
  location: string;
  name: string;
  city: string;
  rating: string | number;
  priceNightly: string;
  priceMonthly: string;
  image: string;
  type: 'SIGNATURE' | 'CURATED';
  isNew?: boolean;
  discount?: string;
}

const properties: Property[] = [
  { id: 1, location: "Costa Rica", name: "PLAYA", city: "SANTA TERESA", rating: 4.8, priceNightly: "$113", priceMonthly: "$3,450", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE', discount: '10% OFF' },
  { id: 2, location: "Portugal", name: "GUINCHO", city: "CASCAIS", rating: 4.5, priceNightly: "$84", priceMonthly: "$2,012", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE' },
  { id: 3, location: "United States", name: "CHELSEA", city: "NEW YORK", rating: 4.3, priceNightly: "$104", priceMonthly: "$2,324", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE', discount: '30% OFF' },
  { id: 4, location: "United States", name: "ENCINITAS GRANDVIEW", city: "SAN DIEGO", rating: 4.8, priceNightly: "$145", priceMonthly: "$3,300", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE' },
  { id: 5, location: "Sri Lanka", name: "WELIGAMA", city: "SRI LANKA", rating: "New", priceNightly: "$86", priceMonthly: "$2,003", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDT1NVmG52bXFNeQoUca-TT6yE2rca1H_8mHX798Np2AtjozY_0vPoyg5wvc5OaBzdgSLGgipQ4jLJJCbAPn0I1GvbXPnOBdXU1fSbqgJYGmHLLJp4wpb3q0-JiIWTS3dtiWZPAoiQqRNU_GFca4VN7KlF5hhJO55LT2tSVRSL7h4KfLHv4Zi6sa7np749CUY-q94Cw0dBTx_4IxIJGep0lIKF4oaufKVUAuahOVhWJoUBEGwebyRjafKITzygppNE33OS1m9ZJF4k", type: 'CURATED', isNew: true },
  { id: 6, location: "Spain", name: "ES CANAR", city: "IBIZA", rating: 4.3, priceNightly: "$145", priceMonthly: "$2,003", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE' },
  { id: 7, location: "France", name: "BORDEAUX", city: "BORDEAUX", rating: 4.3, priceNightly: "$53", priceMonthly: "$1,328", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE' },
  { id: 8, location: "Portugal", name: "SAGRES", city: "ALGARVE", rating: 4.4, priceNightly: "$66", priceMonthly: "$1,526", image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop", type: 'SIGNATURE' }
];

interface PlacesToStayProps {
  onPropertyClick: () => void;
}

const PlacesToStay: React.FC<PlacesToStayProps> = ({ onPropertyClick }) => {
  const [showMap, setShowMap] = useState(false);

  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

const mapBgUrl = `https://api.mapbox.com/styles/v1/mapbox/light-v10/static/2.17,41.38,2/1200x800?access_token=${MAPBOX_TOKEN}`;


  return (
    <div className="fade-in bg-white min-h-screen relative">
      {/* Page Header */}
      <section className="pt-16 md:pt-24 pb-8 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
          <div>
            <h1 className="text-5xl md:text-7xl font-condensed font-black text-primary leading-tight tracking-tighter uppercase italic">
              Anywhere <span className="text-primary/20 font-sans text-xl md:text-3xl font-medium ml-4 normal-case tracking-normal">({properties.length} properties)</span>
            </h1>
            <p className="text-gray-400 text-lg font-sans font-light mt-4">
              Explore the global collection of United Strangers locations.
            </p>
          </div>
          <button className="flex items-center gap-3 bg-white border border-black/10 px-10 py-3.5 rounded-full hover:bg-gray-50 transition-all shadow-sm">
            <span className="material-symbols-outlined text-[20px]">tune</span>
            <span className="text-[11px] font-black uppercase tracking-[0.2em] pt-0.5 font-condensed">Filter Results</span>
          </button>
        </div>
        <div className="h-[1px] w-full bg-black/5"></div>
      </section>

      {!showMap ? (
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 pb-60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {properties.map((prop) => (
            <div key={prop.id} className="group cursor-pointer flex flex-col" onClick={onPropertyClick}>
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 rounded-sm mb-8 shadow-sm">
                <img src={prop.image} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" alt={prop.name} />
                
                {/* Badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className={`px-3 py-1.5 text-[10px] font-condensed font-black uppercase tracking-widest rounded-sm shadow-md ${prop.type === 'SIGNATURE' ? 'bg-primary text-white' : 'bg-[#BCECE0] text-primary'}`}>
                    {prop.type}
                  </span>
                </div>

                <div className="absolute top-6 right-6 flex flex-col items-end gap-2">
                  {prop.discount && (
                    <div className="bg-white px-3 py-1.5 rounded-sm shadow-md flex items-center gap-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-primary leading-none">● {prop.discount}</span>
                    </div>
                  )}
                  {prop.isNew && (
                    <div className="bg-ace-orange text-white px-3 py-1.5 rounded-sm shadow-md flex items-center gap-2">
                       <span className="text-[10px] font-black uppercase tracking-widest leading-none">NEW HOUSE</span>
                    </div>
                  )}
                </div>

                {/* Progress Dots Overlay */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {[0, 1, 2, 3].map(i => <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-white shadow-xl' : 'bg-white/40'}`} />)}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-condensed font-black text-primary leading-tight uppercase tracking-tight group-hover:italic transition-all">
                      {prop.city} — {prop.name}
                    </h3>
                    <p className="text-[13px] text-gray-400 font-sans font-bold uppercase tracking-widest mt-1">{prop.location}</p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 bg-gray-50 px-3 py-1.5 rounded-full">
                    {typeof prop.rating === 'string' ? (
                      <span className="text-[11px] font-black text-ace-orange uppercase tracking-wider">{prop.rating}</span>
                    ) : (
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] FILL text-ace-orange">star</span>
                        <span className="text-sm font-black text-primary">{prop.rating}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="pt-6 border-t border-black/5 mt-6">
                  <span className="text-lg font-sans font-light text-primary/60">
                    From <span className="font-black text-primary">{prop.priceNightly}</span>/night — <span className="font-black text-primary">{prop.priceMonthly}</span>/month
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full h-[calc(100vh-160px)] relative bg-[#E5E3DF] animate-in fade-in duration-700">
         <div
  className="absolute inset-0 grayscale opacity-30 bg-cover bg-center"
  style={{ backgroundImage: `url('${mapBgUrl}')` }}
/>

        </div>
      )}

      {/* Floating Toggle */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[250]">
        <button 
          onClick={() => setShowMap(!showMap)}
          className="bg-black text-white px-12 py-4 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.3)] flex items-center gap-4 hover:scale-105 active:scale-95 transition-all group"
        >
          <span className="material-symbols-outlined text-2xl">
            {showMap ? 'format_list_bulleted' : 'map'}
          </span>
          <span className="font-condensed font-black text-sm uppercase tracking-[0.2em] pt-0.5">
            {showMap ? 'List View' : 'Map View'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default PlacesToStay;