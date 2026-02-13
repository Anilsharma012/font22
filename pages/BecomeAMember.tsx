
import React from 'react';

interface BecomeAMemberProps {
  onApplyClick: () => void;
}

const BecomeAMember: React.FC<BecomeAMemberProps> = ({ onApplyClick }) => {
  return (
    <div className="fade-in bg-[#FAF9F6] min-h-screen">
      {/* Page Header */}
      <header className="pt-20 pb-10 px-6 md:px-24 max-w-[1400px] mx-auto text-center">
        <h1 className="text-4xl md:text-[5.5rem] font-serif italic text-primary leading-none tracking-tighter mb-5">Outsite Membership</h1>
        <p className="text-base md:text-lg font-serif font-light text-gray-500 max-w-xl mx-auto leading-relaxed italic">
          The membership that connects you to people, not just places.
        </p>
      </header>

      {/* Gallery Section - Fixed Tag Nesting */}
      <section className="px-6 md:px-24 max-w-[1400px] mx-auto mb-20 grid grid-cols-1 md:grid-cols-4 gap-1.5">
         <div className="md:col-span-1 overflow-hidden h-[280px] rounded-sm">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600" className="w-full h-full object-cover" alt="Member Life 1" />
         </div>
         <div className="md:col-span-1 overflow-hidden h-[280px] rounded-sm">
            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600" className="w-full h-full object-cover" alt="Member Life 2" />
         </div>
         <div className="md:col-span-1 overflow-hidden h-[280px] rounded-sm">
            <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600" className="w-full h-full object-cover" alt="Member Life 3" />
         </div>
         <div className="md:col-span-1 overflow-hidden h-[280px] rounded-sm relative group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=600" className="w-full h-full object-cover" alt="Member Life 4" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
               <span className="text-white font-condensed font-black text-lg uppercase tracking-widest">+4</span>
            </div>
         </div>
      </section>

      {/* Pricing and Perks Section */}
      <section className="py-16 px-6 md:px-24 bg-white border-y border-black/5">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <p className="text-[8px] font-condensed font-black text-gray-400 mb-4 tracking-[0.3em] uppercase">JOIN THE CLUB</p>
              <h2 className="text-[32px] md:text-[48px] font-serif text-primary leading-[1] mb-6 tracking-tight italic normal-case">Built for the Global Nomad.</h2>
              <p className="text-base text-gray-500 font-sans font-light leading-relaxed max-w-md">
                One membership for life and work across 50+ locations worldwide.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {[
                { icon: 'star', text: 'ACCESS MEMBERS ONLY LOCATIONS' },
                { icon: 'bolt', text: '50% OFF FLASH DEALS' },
                { icon: 'flight', text: '40% OFF EXTENDED STAYS' },
                { icon: 'account_balance_wallet', text: 'EARN CREDITS EVERY STAY' },
                { icon: 'groups', text: 'NEW MEMBER MIXERS' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                   <span className="material-symbols-outlined text-primary text-base font-light">{item.icon}</span>
                   <span className="text-[9px] font-bold text-primary uppercase tracking-[0.15em] font-sans">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-[#FAF9F6] border border-black/10 p-8 flex flex-col justify-between shadow-sm min-h-[300px]">
               <div className="space-y-4">
                 <div className="flex justify-between items-start">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-primary font-sans">YEARLY</h4>
                    <div className="text-right">
                       <p className="text-xl font-sans font-bold text-primary">$199</p>
                       <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Per year</p>
                    </div>
                 </div>
                 <p className="text-[12px] text-gray-500 font-sans font-light leading-relaxed">
                   A flexible way to join. Perfect for trying the lifestyle or planning a year of travel.
                 </p>
               </div>
               <button onClick={onApplyClick} className="w-full bg-primary text-white py-3.5 rounded-full font-sans font-bold uppercase tracking-widest text-[9px] hover:bg-black transition-all mt-8 shadow-md">
                 Join now
               </button>
            </div>

            <div className="bg-[#FAF9F6] border border-black/10 p-8 flex flex-col justify-between shadow-sm min-h-[300px]">
               <div className="space-y-4">
                 <div className="flex justify-between items-start">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-primary font-sans">LIFETIME</h4>
                    <div className="text-right">
                       <p className="text-xl font-sans font-bold text-primary">$999</p>
                       <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Billed once</p>
                    </div>
                 </div>
                 <p className="text-[12px] text-gray-500 font-sans font-light leading-relaxed">
                   One payment, forever access. For the committed long-term traveler.
                 </p>
               </div>
               <button onClick={onApplyClick} className="w-full bg-primary text-white py-3.5 rounded-full font-sans font-bold uppercase tracking-widest text-[9px] hover:bg-black transition-all mt-8 shadow-md">
                 Join now
               </button>
            </div>
          </div>
        </div>
      </section>

      <div className="h-20 bg-white"></div>
    </div>
  );
};

export default BecomeAMember;
