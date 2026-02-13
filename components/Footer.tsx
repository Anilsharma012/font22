import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-40 pb-20 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-24 mb-40">
          <div className="space-y-12">
            {/* Boxed Logo matching Header style */}
            <div className="inline-block border-[4px] border-white p-2">
              <h2 className="font-condensed font-black text-3xl leading-none text-center tracking-tight text-white uppercase">UNITED<br/>STRANGERS</h2>
            </div>
            <p className="text-white/40 text-3xl font-condensed text-black font-black  uppercase  leading-relaxed max-w-sm">
              Work anywhere. Live differently. Editorial hospitality for the global creative class.
            </p>
          </div>

          <div className="w-full max-w-xl space-y-10">
            <h4 className="font-condensed font-black text-[15px] tracking-[0.4em] uppercase text-white/30">NEWSLETTER</h4>
            <h5 className="text-5xl md:text-5xl font-condensed text-white font-white ">Keep up with the journey.</h5>
            <div className="flex border-b border-white/20 focus-within:border-white transition-colors pb-6 group">
               <input 
                 type="email" 
                 placeholder="your@email.com" 
                 className="bg-transparent border-none p-0 flex-1 text-2xl outline-none focus:ring-0 placeholder-white/10 font-sans font-light"
               />
               <button className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors text-3xl">arrow_forward</button>
            </div>
            <p className="text-[14px] text-white/25 uppercase tracking-widest">JOIN 5,000+ CREATIVES ON THE LIST</p>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-24 w-full mb-40">
          <div className="space-y-10">
            <h4 className="font-condensed  font-black text-xs tracking-[0.3em] uppercase text-white">THE HOUSES</h4>
            <ul className="space-y-6">
              {['Signature Locations', 'Curated Stays', 'Places to Stay', 'New Openings', 'Real Estate Partners'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-sm font-sans hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="font-condensed font-black text-xs tracking-[0.3em] uppercase text-white">COMMUNITY</h4>
            <ul className="space-y-6">
              {['Become a Member', 'United Trips', 'The Journal', 'Member Perks', 'Business Stays'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-sm font-sans hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="font-condensed font-black text-xs tracking-[0.3em] uppercase text-white">SUPPORT</h4>
            <ul className="space-y-6">
              {['Contact Us', 'Help Center', 'Gift Cards', 'Mobile App', 'Sustainability'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-sm font-sans hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="font-condensed font-black text-xs tracking-[0.3em] uppercase text-white">FOLLOW</h4>
            <div className="flex flex-wrap gap-6">
               {['facebook', 'instagram', 'linkedin', 'twitter'].map((social) => (
                 <a key={social} href="#" className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-full hover:border-white hover:bg-white/5 transition-all">
                    <span className="material-symbols-outlined text-xl">{social === 'instagram' ? 'photo_camera' : (social === 'twitter' ? 'poker_chip' : social)}</span>
                 </a>
               ))}
            </div>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/5 gap-8">
          <p className="text-[10px] font-condensed font-black uppercase tracking-[0.4em] text-white/20">
            © 2026 UNITED STRANGERS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-12">
            <a href="#" className="text-[10px] font-condensed font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="text-[10px] font-condensed font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-colors">TERMS & CONDITIONS</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;