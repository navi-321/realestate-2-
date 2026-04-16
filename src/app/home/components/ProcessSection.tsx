'use client';

import React, { useEffect, useRef, useState } from 'react';

const processSteps = [
  {
    number: '01',
    phase: 'Discovery',
    title: 'Submit property details',
    body: 'Enter your property address and basic information. Our system immediately pulls tax records, zoning data, and comparable transactions from multiple sources.',
    detail: '< 2 minutes for initial estimate',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    )
  },
  {
    number: '02',
    phase: 'Inspection',
    title: 'Professional site visit',
    body: 'A certified appraiser conducts a thorough on-site evaluation. We assess building condition, amenities, location quality, and income potential with precision.',
    detail: 'Scheduled within 3-5 business days',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    number: '03',
    phase: 'Analysis',
    title: 'Multi-method valuation',
    body: 'We apply income, sales comparison, and cost approaches. Our AI-enhanced analysis cross-references thousands of data points for maximum accuracy.',
    detail: 'Minimum 12 verified comparables',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    )
  },
  {
    number: '04',
    phase: 'Delivery',
    title: 'Comprehensive report',
    body: 'Receive a detailed USPAP-compliant valuation report. Suitable for lenders, investors, legal proceedings, and tax purposes. Electronic delivery with certified hard copy available.',
    detail: 'Delivered within 5-7 business days',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    )
  }
];


const ProcessSection: React.FC = () => {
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

  return (
    <section id="process" ref={sectionRef} className="bg-slate-50 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left: sticky image */}
          <div className={`lg:sticky lg:top-28 reveal-hidden-left ${visible ? 'reveal-visible-left' : ''}`}>
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft-lg">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=1000&fit=crop"
                  alt="Professional appraiser reviewing commercial property documents"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />

                {/* Overlay badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card border border-white/30 rounded-xl p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Expert Insight</p>
                    <p className="font-display text-base font-medium italic text-slate-700 leading-snug">
                      "Data informs, but boots on the ground reveal the true story."
                    </p>
                    <p className="text-xs text-slate-400 mt-1">— Sarah Chen, MAI · Lead Appraiser</p>
                  </div>
                </div>
              </div>

              {/* Accent card */}
              <div className="absolute -bottom-4 -right-4 w-36 bg-navy text-white rounded-xl p-4 rotate-2 shadow-soft-lg">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Established</p>
                <p className="font-display text-3xl font-medium">2012</p>
                <p className="text-xs text-slate-400 mt-0.5">Industry leaders</p>
              </div>
            </div>
          </div>

          {/* Right: process steps */}
          <div>
            <div className={`mb-10 reveal-hidden ${visible ? 'reveal-visible' : ''}`}>
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-6 h-px bg-coral" />
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-coral">Our Process</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-slate-800 leading-[1.15] tracking-tight">
                From inquiry to{' '}
                <span className="italic text-coral">insights.</span>
              </h2>
            </div>

            {/* Steps */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[20px] top-6 bottom-6 w-px bg-gradient-to-b from-coral/40 via-slate-300 to-transparent" />

              <div className="space-y-8">
                {processSteps.map((step, i) => (
                  <div
                    key={step.number}
                    className={`flex gap-5 group reveal-hidden ${visible ? 'reveal-visible' : ''}`}
                    style={{ transitionDelay: `${0.08 + i * 0.1}s` }}
                  >
                    {/* Icon */}
                    <div className="shrink-0 z-10">
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-soft group-hover:border-coral/40 group-hover:text-coral transition-all duration-200 ring-4 ring-slate-50">
                        {step.icon}
                      </div>
                    </div>

                    <div className="pt-0.5">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs font-bold text-coral tracking-wider font-mono">{step.number}</span>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{step.phase}</span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-800 mb-1.5 group-hover:text-coral transition-colors duration-200">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-2">{step.body}</p>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-coral/80">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {step.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

};

export default ProcessSection;