import React from 'react';

const AboutUs: React.FC = () => {
  const stats = [
    { value: '2015', label: 'Founded in Santa Cruz, California' },
    { value: '5,000+', label: 'Members worldwide' },
    { value: '50+', label: 'Spaces for remote workers' }
  ];

  const peopleCards = [
    { title: 'TRUST & SUPPORT', desc: 'Our community pledges to be part of a safe and inclusive space for everyone.', linkLabel: 'Code of Conduct', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=600&auto=format' },
    { title: 'DIVERSITY AT OUTSITE', desc: "We're committed to becoming a place where everyone can feel at home.", linkLabel: 'Letter From Our CEO', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600&auto=format' },
    { title: 'MEMBER HUB', desc: 'We aim to facilitate authentic connections, online and offline.', linkLabel: 'Meet Our Community', img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600&auto=format' }
  ];

  const placesCards = [
    { title: 'LOCAL EXPERIENCES', desc: 'Outsite stays allow you to form deep connections to the people and places you encounter.', linkLabel: 'View all Locations', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600&auto=format' },
    { title: 'SHARED SPACES', desc: 'Outsite creates spaces for long-term travelers and the local community to connect.', linkLabel: 'Outsite Cowork Cafe', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format' },
    { title: 'COMMUNITY INITIATIVES', desc: 'Where possible, we\'ll work with local non-profits to support those who need it the most.', linkLabel: 'Find Out More', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format' }
  ];

  const team = [
    { name: 'EMMANUEL BE', role: 'CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format' },
    { name: 'LIZ FR', role: 'COO', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format' },
    { name: 'STIJN BE', role: 'CTO', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format' },
    { name: 'STEVEN US', role: 'CFO', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format' },
    { name: 'DANI CL', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format' },
    { name: 'REBECCA GB', role: 'Head of Marketing', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format' }
  ];

  const bottomTeam = [
    { name: 'LINDSAY US', role: 'Head of Community', img: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=300&auto=format' },
    { name: 'ANTHONY FR', role: 'Head of Global Development', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format' },
    { name: 'JESSICA PT', role: 'Head of Revenue', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format' }
  ];

  return (
    <div className="fade-in bg-background-light min-h-screen font-sans">
      {/* Our Story Hero */}
      <section className="flex flex-col md:flex-row min-h-[70vh] items-center border-b border-gray-200">
        <div className="flex-1 px-8 md:px-24 py-20 bg-[#F2EFE6]">
          <div className="max-w-md">
            <h1 className="text-6xl md:text-8xl font-display text-primary mb-10 leading-[0.9] tracking-tight">Our Story</h1>
            <p className="text-gray-600 font-light text-[15px] leading-relaxed mb-6">
              United Strangers was founded in 2015 to serve a new segment of location flexible professionals looking to integrate their life and their work. From the simple seed of an idea — to live and work in beautiful locations surrounded by interesting people — United Strangers was born.
            </p>
          </div>
        </div>
        <div className="flex-1 h-full min-h-[500px] relative">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format" 
            alt="United Strangers Community" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Mission Text */}
      <section className="py-24 px-6 md:px-20 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-display text-primary leading-tight font-normal">
          Our mission is to create a world where everyone can design and live their best lives, with the freedom to live and work anywhere.
        </h2>
      </section>

      {/* Stats Section */}
      <section className="pb-32 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center bg-[#EAE7DD]/40 border border-gray-200 p-12 text-center rounded-sm relative overflow-hidden group">
              <h3 className="text-5xl font-display text-primary mb-6 relative z-10">{stat.value}</h3>
              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest relative z-10">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-gray-200 mx-20" />

      {/* Our People Section */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl font-display text-primary mb-6">Our People</h2>
          <p className="text-gray-500 text-sm max-w-md font-light">
            United Strangers is rooted in a diverse and global community, using the remote work revolution to define a new way of life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {peopleCards.map((card, i) => (
            <div key={i} className="flex flex-col group cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-sm mb-6">
                <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">{card.title}</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed font-medium mb-6 flex-1">
                {card.desc}
              </p>
              <a className="text-[10px] font-bold uppercase tracking-widest border-b border-transparent hover:border-primary w-fit pb-1 flex items-center gap-2">
                {card.linkLabel} <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Our Places Section */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl font-display text-primary mb-6">Our Places</h2>
          <p className="text-gray-500 text-sm max-w-md font-light">
            We encourage slow travel, so our Members become temporary residents during their stay.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {placesCards.map((card, i) => (
            <div key={i} className="flex flex-col group cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-sm mb-6">
                <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">{card.title}</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed font-medium mb-6 flex-1">
                {card.desc}
              </p>
              <a className="text-[10px] font-bold uppercase tracking-widest border-b border-transparent hover:border-primary w-fit pb-1 flex items-center gap-2">
                {card.linkLabel} <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-display text-primary mb-4">Our Team</h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-10">Our team works everywhere, and lives differently.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-16 mb-20">
          {team.map((member, i) => (
            <div key={i} className="text-center group">
               <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-6 border border-gray-100 group-hover:border-primary transition-colors">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
               </div>
               <h5 className="text-[10px] font-bold text-primary mb-1 uppercase tracking-tight">{member.name}</h5>
               <p className="text-[9px] text-gray-400 font-medium">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center flex-wrap gap-x-16 gap-y-16">
          {bottomTeam.map((member, i) => (
            <div key={i} className="text-center group w-32">
               <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-6 border border-gray-100 group-hover:border-primary transition-colors">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
               </div>
               <h5 className="text-[10px] font-bold text-primary mb-1 uppercase tracking-tight leading-tight">{member.name}</h5>
               <p className="text-[9px] text-gray-400 font-medium max-w-[100px] mx-auto">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-32"></div>
    </div>
  );
};

export default AboutUs;