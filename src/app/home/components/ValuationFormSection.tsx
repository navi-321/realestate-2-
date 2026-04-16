'use client';

import React, { useState, useRef, useEffect } from 'react';

type Step = 1 | 2 | 3 | 4;

interface FormData {
  facilityName: string;
  email: string;
}

const steps = [
  { step: 1 as Step, title: "Property name or address?", subtitle: "This information remains confidential and secure." },
  { step: 2 as Step, title: "Approximate square footage?", subtitle: "Total leasable or buildable area of the property." },
  { step: 3 as Step, title: "Primary property use?", subtitle: "Helps us determine the appropriate valuation methodology." },
  { step: 4 as Step, title: "Where should we send your report?", subtitle: "Delivered as a secure PDF within 5-7 business days." }
];

const ValuationFormSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [exiting, setExiting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    facilityName: '',
    bedCount: '',
    ownershipStructure: '',
    email: ''
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setVisible(true);},
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const advanceStep = () => {
    setExiting(true);
    setTimeout(() => {
      setExiting(false);
      if (currentStep < 4) {
        setCurrentStep((s) => s + 1 as Step);
      } else {
        setSubmitted(true);
      }
    }, 350);
  };

  const canAdvance = () => {
    if (currentStep === 1) return formData.facilityName.trim().length > 0;
    if (currentStep === 2) return formData.bedCount.trim().length > 0;
    if (currentStep === 3) return formData.ownershipStructure.length > 0;
    if (currentStep === 4) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    return false;
  };

  const stepInfo = steps[currentStep - 1];

  return (
    <section id="valuation-form" ref={sectionRef} className="bg-navy py-20 lg:py-28 relative overflow-hidden">
      {/* Atmospheric bg */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-coral/10 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-400/5 blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: Value prop */}
          <div className={`reveal-hidden ${visible ? 'reveal-visible' : ''}`}>
            <div className="inline-flex items-center gap-2 mb-5 bg-coral/15 border border-coral/25 rounded-full px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-coral" />
              </span>
              <span className="text-xs font-semibold text-coral uppercase tracking-wider">Reports in 5-7 business days</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-medium text-white leading-[1.1] tracking-tight mb-5">
              Get your comprehensive{' '}
              <span className="italic text-coral">valuation</span>{' '}
              report.
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-md">
              Four simple questions. A detailed, USPAP-compliant appraisal prepared by certified professionals with deep market expertise.
            </p>

            {/* What's included */}
            <div className="space-y-3 mb-8">
              {[
                { title: 'Income Approach Analysis', desc: 'NOI capitalized against current market cap rates for your property type and location.' },
                { title: 'Sales Comparison Approach', desc: 'Minimum 12 verified comparable transactions within 12 months.' },
                { title: 'Market Risk Assessment', desc: 'Zoning analysis, demographic trends, and competitive landscape evaluation.' },
                { title: 'Replacement Cost Analysis', desc: 'Land value plus construction costs minus depreciation where applicable.' }
              ].map((item) => (
                <div key={item.title} className="flex gap-3 items-start group">
                  <div className="shrink-0 w-5 h-5 rounded-full bg-coral/20 border border-coral/30 flex items-center justify-center mt-0.5 group-hover:bg-coral/30 transition-colors">
                    <svg className="w-3 h-3 text-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/90 mb-0.5">{item.title}</p>
                    <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 pt-6 border-t border-white/10">
              <div className="flex -space-x-2">
                {[
                  { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face", alt: 'Client photo' },
                  { src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face", alt: 'Client photo' },
                  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face", alt: 'Client photo' }
                ].map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar.src}
                    alt={avatar.alt}
                    className="w-8 h-8 rounded-full object-cover border-2 border-navy"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-white/80">850+ clients served</p>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-3 h-3 text-coral fill-coral" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Progressive form */}
          <div className={`reveal-hidden stagger-2 ${visible ? 'reveal-visible' : ''}`}>
            {!submitted ? (
              <div className="bg-white rounded-2xl p-7 shadow-[0_24px_64px_rgba(0,0,0,0.25)] relative overflow-hidden">
                {/* Inner glow */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-coral/8 rounded-full blur-3xl pointer-events-none" />

                {/* Progress steps */}
                <div className="flex items-center gap-2 mb-6">
                  {[1, 2, 3, 4].map((s) => (
                    <React.Fragment key={s}>
                      <div
                        className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all duration-300 ${
                          s < currentStep
                            ? 'bg-coral text-white'
                            : s === currentStep
                            ? 'bg-navy text-white'
                            : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {s < currentStep ? (
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        ) : (
                          s
                        )}
                      </div>
                      {s < 4 && (
                        <div className={`flex-1 h-0.5 rounded-full transition-all duration-400 ${s < currentStep ? 'bg-coral' : 'bg-slate-200'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Step card */}
                <div className={`${exiting ? 'form-card-exit' : 'form-card-enter'}`} key={currentStep}>
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-terracotta mb-2">
                      Step {currentStep} of 4
                    </p>
                    <h3 className="font-fraunces text-2xl font-light text-adobe mb-2">
                      {stepInfo.title}
                    </h3>
                    <p className="text-sm text-adobe/55 leading-relaxed">{stepInfo.subtitle}</p>
                  </div>

                  {/* Step 1: Property name */}
                {currentStep === 1 && (
                  <input
                    type="text"
                    value={formData.facilityName}
                    onChange={(e) => setFormData((p) => ({ ...p, facilityName: e.target.value }))}
                    placeholder="e.g. Metro Office Plaza"
                    className="w-full px-4 py-3.5 text-base text-slate-700 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-coral transition-all duration-200 placeholder:text-slate-400 font-medium"
                    onKeyDown={(e) => e.key === 'Enter' && canAdvance() && advanceStep()}
                    autoFocus
                    aria-label="Property name"
                  />
                )}

                  {/* Step 2: Square footage */}
                {currentStep === 2 && (
                  <div className="space-y-3">
                    <input
                      type="number"
                      value={formData.bedCount}
                      onChange={(e) => setFormData((p) => ({ ...p, bedCount: e.target.value }))}
                      placeholder="e.g. 125000"
                      min="1000"
                      className="w-full px-4 py-3.5 text-base text-slate-700 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-coral transition-all duration-200 placeholder:text-slate-400 font-medium"
                      onKeyDown={(e) => e.key === 'Enter' && canAdvance() && advanceStep()}
                      autoFocus
                      aria-label="Square footage"
                    />
                    <div className="flex gap-2 flex-wrap">
                      {['10K-25K', '25K-50K', '50K-100K', '100K+'].map((range) => (
                        <button
                          key={range}
                          onClick={() => setFormData((p) => ({ ...p, bedCount: range.split('-')[0].replace('K', '000') }))}
                          className="text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-300 text-slate-500 hover:border-coral/40 hover:text-coral transition-all duration-200"
                        >
                          {range} SF
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                  {/* Step 3: Property use */}
                {currentStep === 3 && (
                  <div className="space-y-3">
                    {[
                      { value: 'office', label: 'Office Building', desc: 'Single or multi-tenant commercial office space' },
                      { value: 'retail', label: 'Retail / Shopping Center', desc: 'Strip malls, big box, or standalone retail' },
                      { value: 'industrial', label: 'Industrial / Warehouse', desc: 'Manufacturing, distribution, or storage facilities' },
                      { value: 'mixed', label: 'Mixed-Use Development', desc: 'Combination of residential, retail, and office' }
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setFormData((p) => ({ ...p, ownershipStructure: opt.value }))}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all duration-200 ${
                          formData.ownershipStructure === opt.value
                            ? 'border-coral bg-coral/5'
                            : 'border-slate-200 bg-slate-50 hover:border-coral/30'
                        }`}
                      >
                        <p className={`text-sm font-semibold ${formData.ownershipStructure === opt.value ? 'text-coral' : 'text-slate-700'}`}>
                          {opt.label}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                )}

                  {/* Step 4: Email */}
                {currentStep === 4 && (
                  <div className="space-y-3">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3.5 text-base text-slate-700 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-coral transition-all duration-200 placeholder:text-slate-400 font-medium"
                      onKeyDown={(e) => e.key === 'Enter' && canAdvance() && advanceStep()}
                      autoFocus
                      aria-label="Email address for report delivery"
                    />
                    <p className="text-xs text-slate-400 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                      Your information is never shared or sold.
                    </p>
                  </div>
                )}
                </div>

                {/* Advance button */}
                <button
                  onClick={advanceStep}
                  disabled={!canAdvance()}
                  className="mt-5 w-full bg-coral text-white font-semibold text-sm py-3.5 rounded-xl hover:bg-coral-dark transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shadow-coral flex items-center justify-center gap-2 group"
                >
                  {currentStep === 4 ? 'Request Valuation Report' : 'Continue'}
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>

                {/* Secondary CTA */}
                <p className="mt-3 text-center text-xs text-slate-400">
                  Prefer to speak first?{' '}
                  <a href="tel:+18001234567" className="text-coral font-semibold hover:text-coral-dark transition-colors underline underline-offset-2">
                    Schedule a consultation →
                  </a>
                </p>
              </div>
            ) : (
              /* Success state */
              <div className="bg-white rounded-2xl p-8 shadow-[0_24px_64px_rgba(0,0,0,0.25)] text-center">
                <div className="w-14 h-14 rounded-full bg-coral/15 border border-coral/30 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-7 h-7 text-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-medium text-slate-800 mb-2">
                  Your request is confirmed.
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xs mx-auto">
                  A certified appraiser will review <strong className="text-slate-800 font-semibold">{formData.facilityName}</strong> and deliver your comprehensive report to <strong className="text-slate-800 font-semibold">{formData.email}</strong> within 5-7 business days.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">What happens next</p>
                  {[
                    'Property data verification and market analysis',
                    'Comparable sales research and verification',
                    'Senior appraiser review and certification',
                    'Secure PDF delivery to your inbox'
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-2 mb-1.5 last:mb-0">
                      <span className="text-xs font-bold text-coral shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                      <p className="text-xs text-slate-500">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default ValuationFormSection;