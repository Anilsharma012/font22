
import React from 'react';

interface CoworkCafeProps {
  onViewDetails?: () => void;
}

const CoworkCafe: React.FC<CoworkCafeProps> = ({ onViewDetails }) => {
  const events = [
    { date: 'FEB 13', time: 'FRIDAYS 7-10PM', title: 'Social Hour Lisboa', location: 'Lisbon - Cais do Sodre', start: '06:30 PM', img: 'https://images.unsplash.com/photo-1543157145-f78c636d023d?q=80&w=800' },
    { date: 'FEB 13', time: 'FRIDAYS 7-10PM', title: 'Social Hour Lisboa', location: 'Lisbon - Cais do Sodre', start: '06:30 PM', img: 'https://images.unsplash.com/photo-1543157145-f78c636d023d?q=80&w=800' },
    { date: 'FEB 20', time: 'FRIDAYS 7-10PM', title: 'Social Hour Lisboa', location: 'Lisbon - Cais do Sodre', start: '06:30 PM', img: 'https://images.unsplash.com/photo-1543157145-f78c636d023d?q=80&w=800' },
    { date: 'FEB 27', time: 'FRIDAYS 7-10PM', title: 'Social Hour Lisboa', location: 'Lisbon - Cais do Sodre', start: '06:30 PM', img: 'https://images.unsplash.com/photo-1543157145-f78c636d023d?q=80&w=800' },
  ];

  return (
    <div className="fade-in bg-[#FAF9F6] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Cafe Hero" 
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-6">
          <span className="text-[11px] font-condensed font-black tracking-[0.3em] uppercase mb-4 block">DESIGNED FOR REMOTE WORKERS</span>
          <h1 className="text-6xl md:text-[5.5rem] font-serif italic mb-8 normal-case leading-none">Outsite Cowork Cafe</h1>
          <div className="h-[1px] w-24 bg-white/60 mx-auto mb-8" />
          <p className="text-xl md:text-2xl font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Spaces designed for locals and travelers to caffeinate, cowork and collaborate - together.
          </p>
        </div>
      </section>

      {/* Our Spaces */}
      <section className="py-32 px-6 md:px-24 bg-white">
        <div className="max-w-[1400px] mx-auto text-center space-y-16">
          <h2 className="text-6xl md:text-7xl font-serif italic text-primary">Our Spaces</h2>
          
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="aspect-[16/10] overflow-hidden rounded-sm shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" 
                className="w-full h-full object-cover" 
                alt="Cafe Interior" 
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-condensed font-black tracking-widest uppercase">CAIS DO SODRE</h3>
              <p className="text-lg text-gray-500 font-sans font-light max-w-2xl mx-auto leading-relaxed">
                A central workspace in Lisbon with plenty of desks, fast Wifi and coffee and food menu available. Daily, weekly, monthly and flexi passes are available to purchase.
              </p>
              <button 
                onClick={onViewDetails}
                className="bg-black text-white px-10 py-4 rounded-full font-condensed font-black uppercase tracking-widest text-[13px] hover:bg-primary transition-all shadow-lg"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-32 px-6 md:px-24 bg-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-6xl md:text-7xl font-serif italic text-primary mb-24">Events</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {events.map((event, i) => (
              <div key={i} className="bg-white border border-black/5 rounded-sm overflow-hidden flex flex-col group shadow-sm hover:shadow-md transition-shadow">
                <div className="relative aspect-square overflow-hidden">
                   <img src={event.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={event.title} />
                   <div className="absolute top-4 left-4 bg-black text-white p-3 text-center min-w-[70px]">
                      <div className="text-[10px] font-bold uppercase tracking-widest border-b border-white/20 pb-1 mb-1">{event.date.split(' ')[0]}</div>
                      <div className="text-2xl font-condensed font-black leading-none">{event.date.split(' ')[1]}</div>
                   </div>
                   <div className="absolute bottom-4 left-4 text-white text-[10px] font-bold uppercase tracking-widest bg-black/40 backdrop-blur-sm px-3 py-1 rounded-sm">
                      {event.time}
                   </div>
                </div>
                <div className="p-8 flex-1 flex flex-col space-y-6">
                   <div className="space-y-4">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">OPEN TO THE PUBLIC</span>
                      <h4 className="text-2xl font-serif italic text-primary leading-tight">{event.title}</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-gray-500">
                          <span className="material-symbols-outlined text-[18px]">schedule</span>
                          <span className="text-[13px] font-medium">{event.start}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500">
                          <span className="material-symbols-outlined text-[18px]">location_on</span>
                          <span className="text-[13px] font-medium">{event.location}</span>
                        </div>
                      </div>
                   </div>
                   <button className="w-full py-4 border border-black/10 rounded-full text-[11px] font-condensed font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all mt-auto">
                      Buy Ticket
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-6 md:px-24 bg-white border-t border-black/5">
        <div className="max-w-xl mx-auto space-y-12">
          <div className="space-y-4">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">WORK REMOTELY?</span>
            <h2 className="text-5xl md:text-6xl font-serif italic leading-none">Sign up for Outsite Launches.</h2>
            <p className="text-[15px] text-gray-500 font-sans font-light leading-relaxed">
              Outsite is a platform of spaces, services and community for remote workers and creatives. Sign up to our newsletter to find out more.
            </p>
          </div>
          <div className="space-y-6">
             <input type="email" placeholder="Enter your email" className="w-full bg-[#FAF9F6] border border-black/10 py-5 px-8 focus:ring-1 focus:ring-primary rounded-sm outline-none font-sans" />
             <button className="bg-black text-white px-12 py-5 rounded-full font-condensed font-black uppercase tracking-widest text-[12px] hover:bg-primary transition-all shadow-xl">
                Sign me up
             </button>
          </div>
        </div>
      </section>

      <div className="h-20 bg-white"></div>
    </div>
  );
};

export default CoworkCafe;
