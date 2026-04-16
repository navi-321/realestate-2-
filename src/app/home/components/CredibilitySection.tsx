'use client';

import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { value: '$4.2B', label: 'Assets appraised', sub: 'Since 2012' },
  { value: '850+', label: 'Properties valued', sub: 'Across 28 states' },
  { value: '5 days', label: 'Average turnaround', sub: 'Full valuation report' },
  { value: '96%', label: 'Client satisfaction', sub: 'Based on post-delivery surveys' }
];

const testimonials = [
  {
    quote: "ValueWise delivered a comprehensive valuation that helped us secure financing for our mixed-use development. Their analysis was thorough and stood up to rigorous lender scrutiny.",
    name: "Jennifer Walsh",
    role: "Managing Director, Walsh Development Group",
    location: "Denver, CO",
    deal: "240K SF mixed-use — $42M",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
    alt: "Jennifer Walsh, professional woman in business attire"
  },
  {
    quote: "We needed a defensible valuation for a complex 1031 exchange involving multiple commercial properties. ValueWise completed the work ahead of schedule with exceptional detail.",
    name: "Robert Kim",
    role: "Partner, Kim & Associates Tax Advisors",
    location: "Seattle, WA",
    deal: "Portfolio exchange — $18M",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    alt: "Robert Kim, professional man in suit"
  },
  {
    quote: "As an institutional investor, we require precise valuations for our acquisitions. ValueWise has consistently delivered reports that meet our stringent standards.",
    name: "Alexandra Torres",
    role: "Director of Acquisitions, Pinnacle REIT",
    location: "Miami, FL",
    deal: "12-property portfolio — $156M",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
    alt: "Alexandra Torres, professional woman in corporate attire"
  }
];


const CountUpStat: React.FC<{value: string;label: string;sub: string;visible: boolean;delay: number;}> = ({
  value, label, sub, visible, delay
}) => {
  return (
    <div
      className={`text-center reveal-hidden ${visible ? 'reveal-visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <p className="font-display text-4xl lg:text-5xl font-medium text-slate-800 mb-2 tracking-tight">{value}</p>
      <p className="text-sm font-semibold text-slate-600 mb-1">{label}</p>
      <p className="text-xs text-slate-400">{sub}</p>
    </div>
  );
};

const CredibilitySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Scrolling firm names
  const firms = [
    'Blackstone', 'CBRE', 'JLL', 'Colliers', 'Marcus & Millichap',
    'Eastdil Secured', 'HFF', 'Walker & Dunlop', 'Berkadia',
    'KeyBank Real Estate', 'Capital One', 'Wells Fargo Commercial'
  ];

  return (
    <section id="results" ref={sectionRef} className="bg-ivory py-20 lg:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 reveal-hidden ${visible ? 'reveal-visible' : ''}`}>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-coral" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-coral">Proven Results</span>
            <div className="w-6 h-px bg-coral" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-slate-800 leading-[1.15] tracking-tight mb-4">
            Trusted by industry{' '}
            <span className="italic text-coral">leaders.</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Over a decade of delivering precise valuations for complex commercial real estate transactions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 pb-16 border-b border-slate-200">
          {stats.map((stat, i) => (
            <CountUpStat key={stat.label} {...stat} visible={visible} delay={i * 0.1} />
          ))}
        </div>

        {/* Scrolling firm marquee */}
        <div className="mb-16">
          <p className={`text-center text-xs font-bold uppercase tracking-[0.15em] text-slate-400 mb-6 reveal-hidden ${visible ? 'reveal-visible' : ''}`}>
            Trusted by leading firms
          </p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-ivory to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-ivory to-transparent z-10 pointer-events-none" />
            <div className="flex marquee-track gap-10 items-center" style={{ width: 'max-content' }}>
              {[...firms, ...firms].map((firm, i) => (
                <span
                  key={`${firm}-${i}`}
                  className="text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors whitespace-nowrap cursor-default shrink-0"
                >
                  {firm}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`testimonial-card bg-white border border-slate-200 rounded-xl p-6 reveal-hidden ${visible ? 'reveal-visible' : ''}`}
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-coral fill-coral" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Deal badge */}
              <div className="inline-flex items-center gap-1.5 bg-coral/10 border border-coral/20 rounded-full px-3 py-1 mb-4">
                <span className="text-[10px] font-bold text-coral uppercase tracking-wide">{t.deal}</span>
              </div>

              <blockquote className="text-sm text-slate-600 leading-relaxed mb-5 font-normal">
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <img
                  src={t.avatar}
                  alt={t.alt}
                  className="rounded-lg object-cover ring-2 ring-slate-100 w-10 h-10"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                  <p className="text-xs text-slate-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CredibilitySection;