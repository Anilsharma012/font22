
import React from 'react';

const CoworkCafeDetail: React.FC = () => {
  const amenities = [
    { icon: 'wifi', label: 'High-speed Wifi' },
    { icon: 'lock', label: 'Locker Storage' },
    { icon: 'chair_alt', label: 'Comfortable Chairs' },
    { icon: 'support_agent', label: 'On-site Staff' },
    { icon: 'groups', label: 'Meeting Rooms' },
    { icon: 'podcasts', label: 'Phone Booths' },
    { icon: 'event', label: 'Professional Events' },
    { icon: 'restaurant_menu', label: 'Food & Beverage' },
  ];

  const passes = [
    {
      title: 'Flexi Pass (10 days)',
      validity: 'Valid for 1 year from start date',
      features: [
        'Access from Monday to Friday (9AM to 6PM)',
        'Hot desk',
        'Meeting rooms and phone booth access upon availability',
        'Fast Wifi',
        '1 Welcome drink'
      ],
      price: '150€'
    },
    {
      title: 'Half Day Pass',
      validity: 'Valid for half a day (only after 2:00 PM)',
      features: [
        'Access from Monday to Friday (2PM to 6PM)',
        'Hot desk',
        'Meeting rooms and phone booth access upon availability',
        'Fast Wifi'
      ],
      price: '15€'
    }
  ];

  const upcomingEvents = [
    { date: 'FEB 13', title: 'Social Hour Lisboa', time: '06:30 PM', location: 'Lisbon - Cais do Sodre' },
    { date: 'FEB 13', title: 'Social Hour Lisboa', time: '06:30 PM', location: 'Lisbon - Cais do Sodre' },
    { date: 'FEB 20', title: 'Social Hour Lisboa', time: '06:30 PM', location: 'Lisbon - Cais do Sodre' },
    { date: 'FEB 27', title: 'Social Hour Lisboa', time: '06:30 PM', location: 'Lisbon - Cais do Sodre' },
  ];

  return (
    <div className="fade-in bg-[#FAF9F6] min-h-screen">
      {/* Header Branding Overlay */}
      <div className="absolute top-0 left-0 w-full z-20 px-12 py-10 flex justify-between items-center text-white">
        <div className="flex flex-col border-l-2 border-white/20 pl-6">
            <span className="text-[12px] font-condensed font-black tracking-ace-wide uppercase opacity-60">OUTSIDE</span>
            <span className="text-[24px] font-condensed font-black tracking-widest uppercase leading-none">COWORKCAFE</span>
        </div>
        <span className="text-[14px] font-sans font-bold uppercase tracking-ace-wide bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">Lisbon</span>
      </div>

      {/* Hero Section - Matching Ace Hotel "Zoom" and Typography */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105" 
          alt="Cafe Detail Hero" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        <div className="relative z-10 text-center text-white px-6 mt-20 max-w-[1600px]">
          <span className="text-[14px] font-condensed font-black tracking-ace-wide uppercase mb-8 block opacity-80">CAIS DO SODRE</span>
          <h1 className="hero-zoom mb-12 drop-shadow-2xl">
            Cowork Cafe<br/>
            <span className="italic font-serif normal-case tracking-normal">Lisbon</span>
          </h1>
          <p className="text-xl md:text-3xl font-sans font-light max-w-4xl mx-auto leading-relaxed opacity-70">
            A central workspace in Lisbon with plenty of desks, fast Wifi and coffee and food menu available.
          </p>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-white text-6xl font-light">expand_more</span>
        </div>
      </section>

      {/* The Space & Amenities - High Contrast */}
      <section id="space" className="py-48 px-6 md:px-24 bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          <div className="space-y-16">
            <div className="space-y-6">
               <span className="text-[12px] font-condensed font-black tracking-ace-wide uppercase text-primary/40">EXPLORE THE SPACE</span>
               <h2 className="text-7xl md:text-9xl font-serif italic text-primary leading-none">The Space</h2>
            </div>
            <p className="text-xl md:text-3xl text-gray-500 font-sans font-light leading-relaxed">
              Outsite Cowork Cafe is an open space with varied seating, meeting rooms and locker storage. The menu is comprised of fresh, healthy local options, and all coffee is sustainably sourced.
            </p>
            <div className="space-y-2 pt-8 border-t border-black/5">
              <h4 className="text-[14px] font-condensed font-black uppercase tracking-widest text-primary">Opening hours</h4>
              <p className="text-2xl text-gray-400 font-sans font-light">Mon - Fri: 9:00 AM - 6:00 PM</p>
            </div>
          </div>

          <div className="bg-[#EAE8E4] p-12 md:p-24 rounded-sm space-y-16 shadow-2xl">
            <h3 className="text-4xl font-serif italic text-primary">Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-16">
              {amenities.map((item, i) => (
                <div key={i} className="flex items-center gap-6 border-b border-black/5 pb-6">
                  <span className="material-symbols-outlined text-primary text-3xl font-light">{item.icon}</span>
                  <span className="text-[16px] font-sans font-bold text-gray-600 uppercase tracking-tight">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Passes Section - Zoomed Scale */}
      <section id="passes" className="py-48 px-6 md:px-24 bg-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto space-y-32">
          <div className="text-center space-y-8">
            <h2 className="hero-zoom !text-[12vw] text-primary">Passes.</h2>
            <p className="text-xl md:text-3xl text-gray-500 font-sans font-light max-w-4xl mx-auto leading-relaxed">
              Outsite Cowork Cafe Passes are built with nomads, travelers and locals in mind. Select your pass, grab a coffee, and make yourself at home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {passes.map((pass, i) => (
              <div key={i} className="bg-white border border-black p-16 md:p-24 flex flex-col justify-between group shadow-2xl hover:-translate-y-2 transition-all">
                <div className="space-y-16">
                  <div className="space-y-4">
                    <h3 className="text-5xl md:text-7xl font-condensed font-[900] text-primary uppercase">{pass.title}</h3>
                    <p className="text-xl text-gray-400 font-sans font-medium italic">{pass.validity}</p>
                  </div>
                  <ul className="space-y-8">
                    {pass.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-6">
                        <span className="material-symbols-outlined text-primary text-2xl font-black">check</span>
                        <span className="text-xl text-gray-600 font-sans font-medium leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-24 flex items-center justify-between gap-12">
                   <div className="text-6xl font-condensed font-[900] text-primary">{pass.price}</div>
                   <button className="flex-1 py-6 bg-black text-white rounded-full font-condensed font-black uppercase tracking-ace-wide text-[14px] hover:bg-ace-orange hover:text-black transition-all shadow-xl">
                      Buy Pass
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs Navigation - Sticky */}
      <nav className="sticky top-[95px] z-[100] bg-white/95 backdrop-blur-md border-y border-black/5">
         <div className="max-w-[1400px] mx-auto flex justify-center gap-20 overflow-x-auto no-scrollbar py-10 px-6">
            {['SPACE', 'PASSES', 'EVENTS', 'LOCATION', 'FOR TEAMS'].map(tab => (
              <button key={tab} className={`text-[12px] font-condensed font-black uppercase tracking-ace-wide pb-1 border-b-2 transition-all ${tab === 'EVENTS' ? 'border-primary text-primary' : 'border-transparent text-gray-300 hover:text-primary'}`}>
                {tab}
              </button>
            ))}
         </div>
      </nav>

      {/* Upcoming Events - Vertical Layout from Screenshot */}
      <section id="events" className="py-48 px-6 md:px-24 bg-white">
        <div className="max-w-[1400px] mx-auto space-y-32">
          <h2 className="hero-zoom !text-[12vw] text-primary text-center leading-none">Upcoming<br/><span className="italic font-serif normal-case">Events</span></h2>
          
          <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
            {upcomingEvents.map((event, i) => (
              <div key={i} className="flex flex-col md:flex-row bg-[#FAF9F6] border border-black/10 rounded-sm overflow-hidden shadow-sm group hover:shadow-2xl transition-all">
                 <div className="bg-primary text-white p-16 flex flex-col items-center justify-center min-w-[220px]">
                    <span className="text-[14px] font-bold uppercase tracking-ace-wide border-b border-white/20 pb-3 mb-3">{event.date.split(' ')[0]}</span>
                    <span className="text-6xl font-condensed font-black leading-none">{event.date.split(' ')[1]}</span>
                 </div>
                 <div className="p-16 flex-1 flex flex-col justify-center space-y-12">
                    <div className="space-y-6">
                       <span className="text-[11px] font-black text-gray-400 uppercase tracking-ace-wide">OPEN TO THE PUBLIC</span>
                       <h4 className="text-5xl md:text-6xl font-serif italic text-primary">{event.title}</h4>
                       <div className="flex flex-col md:flex-row md:items-center gap-10 text-gray-400">
                          <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-[24px]">schedule</span>
                            <span className="text-[18px] font-medium">{event.time}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-[24px]">location_on</span>
                            <span className="text-[18px] font-medium">{event.location}</span>
                          </div>
                       </div>
                    </div>
                    <button className="w-full py-6 border-2 border-black rounded-full text-[13px] font-condensed font-black uppercase tracking-ace-wide hover:bg-black hover:text-white transition-all">
                       Buy Ticket
                    </button>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Teams - Large Hero Blocks */}
      <section id="for-teams" className="py-48 px-6 md:px-24 bg-[#EAE8E4]">
        <div className="max-w-[1400px] mx-auto text-center space-y-48">
           <h2 className="hero-zoom !text-[15vw] text-primary italic">For Teams</h2>
           
           <div className="space-y-48">
              <div className="max-w-5xl mx-auto space-y-16">
                 <h3 className="text-6xl font-condensed font-black tracking-ace-tighter uppercase">Team Retreats</h3>
                 <p className="text-2xl md:text-4xl text-gray-600 font-sans font-light leading-relaxed">
                    You will find Outsite Lisbon above the Cowork Cafe. This is a 4 floor apartment building, perfect for team retreats.
                 </p>
                 <button className="bg-black text-white px-20 py-6 rounded-full font-condensed font-black uppercase tracking-ace-wide text-[14px] hover:bg-primary transition-all shadow-2xl">
                    Get a Quote
                 </button>
              </div>

              <div className="max-w-[1400px] mx-auto space-y-24">
                 <div className="aspect-[21/9] overflow-hidden rounded-sm shadow-2xl border-[10px] border-white">
                    <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600" 
                      className="w-full h-full object-cover" 
                      alt="Meeting Space" 
                    />
                 </div>
                 <div className="max-w-5xl mx-auto space-y-16">
                    <h3 className="text-6xl font-condensed font-black tracking-ace-tighter uppercase">Event & Meeting Space</h3>
                    <p className="text-2xl md:text-4xl text-gray-600 font-sans font-light leading-relaxed">
                       Outsite Lisbon has a 105m² event space, including a bar, available for rental. The space can hold 40 seated or 100 standing.
                    </p>
                    <button className="bg-black text-white px-20 py-6 rounded-full font-condensed font-black uppercase tracking-ace-wide text-[14px] hover:bg-primary transition-all shadow-2xl">
                       Get a Quote
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Page Footer */}
      <footer className="bg-black text-white py-48 px-6 md:px-24 text-center">
         <div className="flex flex-col items-center space-y-16">
            <div className="flex flex-col items-center">
               <span className="text-[14px] font-condensed font-black tracking-ace-wide uppercase opacity-40 mb-2">OUTSIDE</span>
               <span className="text-[44px] font-condensed font-black tracking-widest uppercase leading-none">COWORKCAFE</span>
            </div>
            <div className="flex gap-16">
               {['facebook', 'photo_camera', 'poker_chip', 'work', 'play_circle'].map(icon => (
                 <span key={icon} className="material-symbols-outlined text-white/40 hover:text-white transition-colors cursor-pointer text-4xl">{icon}</span>
               ))}
            </div>
            <p className="text-[13px] font-condensed font-black uppercase tracking-ace-wide text-white/20">
               © OUTSITE. ALL RIGHTS RESERVED.
            </p>
         </div>
      </footer>
    </div>
  );
};

export default CoworkCafeDetail;
