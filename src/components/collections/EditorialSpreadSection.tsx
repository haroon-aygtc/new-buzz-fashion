import React from 'react';
import Reveal from '@/components/ui/Reveal';

export default function EditorialSpreadSection() {
  return (
    <section className="py-20 lg:py-24 bg-surface overflow-hidden border-t border-outline-variant/20">
      <div className="max-w-screen-2xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          
          {/* Quote & Author (Left side on Desktop, Bottom on Mobile) */}
          <div className="order-2 md:order-1 relative">
            <Reveal>
              {/* Giant decorative quote mark */}
              <span className="font-headline text-primary text-8xl md:text-9xl opacity-10 absolute -top-16 -left-8 md:-left-12 pointer-events-none">
                “
              </span>
              
              <blockquote className="font-headline text-5xl md:text-6xl lg:text-7xl italic leading-[1.1] mb-12 text-on-surface relative z-10 tracking-tighter">
                Fashion is not merely what we wear, but the silent language of <span className="text-primary not-italic font-bold tracking-tighter">perfection</span> in craft.
              </blockquote>
              
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/30">
                  <img 
                    alt="The Master Hand" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0lI51gSEbB32DGwlijxgyE8cgBc-TI8GRRtLa73MaUAREHfMe3Nzlif-s2uDUQM-QsjyUOfDolfTOdlC4FL4rP4traaV4rn_rWVqiYE_CqIquHg2RpPD8XtpRU_gV82cIOtIvzQTsidAQfmD6J2DiT_uLfuASOJAgzvlhZSXAu2RH9CBVVKEc5tyRvP_0DOwYB1OKSeLi5r4lBaAxfYncuuWQGu_Xz7FJ3Lnc6189jD8nSN5sWyoMBDgB9r3lobV_oKPd1Fp_Bjhd"
                  />
                </div>
                <div>
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface">The Master Hand</p>
                  <p className="text-xs text-secondary font-headline italic mt-1">Head of Atelier, Newbuzz</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Maison Imagery Grid (Right side on Desktop, Top on Mobile) */}
          <div className="order-1 md:order-2 relative">
            <Reveal delay={0.2}>
              {/* 3D Float Decorative Ring */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-primary/5 border-[40px] rounded-full pointer-events-none animate-[spin_60s_linear_infinite]"></div>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6 relative z-10">
                {/* Column 1 - Downshifted */}
                <div className="space-y-4 md:space-y-6 pt-12">
                  <div className="overflow-hidden rounded-sm shadow-lg group">
                    <img 
                      alt="Process 1" 
                      className="w-full aspect-square object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx7rdHnzlS_y2UulHTeNvZMQ2wNAcjZn50OMplxLyhVuuHpbBC-2QKlwM0chwWf3nZUNGHlMT3t0aZisp8IFAmd-n4wqWOKruMeCWrHRm_oCvC0chNlNZsYKk98F3xaS0clty33Pg7bZuaiBfe1cTSoJ5ZyLGpGsT5f9FlogChNr_2qSB5NXURl9Z-NmxUBBoCvUcYtCUklXQ9owdqFjEAm4v097FSIwmPIW-XX_PhYvgQweBbpEZABBiMA5wBAnNZda5ALu-YDNba"
                    />
                  </div>
                  <div className="overflow-hidden rounded-sm shadow-lg group">
                    <img 
                      alt="Process 2" 
                      className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-all duration-700" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3HsVyfHCKddNUYP2IhOZKmod4of7F1LaZD2Zevq3LdbwXcpKo2q-A2k1QKnAVqRtuurabZkvr9Vz5a6WypxgJ734tyjI4O7EOUyQUM181iggB8_rwQgQYQgC_wajR_APKYqg4YXmPlrfUPfjUyvQud_4c3ZZQn4MMA9HRYoAF-AS9X1gYcyTp-F4fFEj9stVGuHMXa95w8xGqpxz6iLC32IGJPtYOO0ONr40LBVj_SdkQx2_e-ZlmUQRZkhAANq7-61ZK8V_DMYxJ"
                    />
                  </div>
                </div>
                
                {/* Column 2 - Normal alignment */}
                <div className="space-y-4 md:space-y-6">
                  <div className="overflow-hidden rounded-sm shadow-lg group">
                    <img 
                      alt="Process 3" 
                      className="w-full aspect-[2/3] object-cover grayscale opacity-90 hover:grayscale-0 hover:scale-105 transition-all duration-700" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmABS0eKGWFYV5a9yqgGeJk0hPIXZUADpVf9_qvamc9fsvQ6k0zQYRo5VdGY1UCKqoaCsEXjq2GMlz3iR1y84vI5snAs8S9Wyn20m_fsHuqZFaHZUl1r3BwwghLAgFWjq1RwpPlQ5IUHDPEjxrnXQwvcRBAvdhMnrEtSfeTL3JoqiOb3jhUVtYTvYTmOPAmZjxxgyiY2QJK4QIljSs07KC1M_FunXZ4NQZUjeSnIeq9bKG-ltUhWFtQwxz0NA4hIIVHFRxnxO3E4ks"
                    />
                  </div>
                  <div className="overflow-hidden rounded-sm shadow-lg group">
                    <img 
                      alt="Process 4" 
                      className="w-full aspect-square object-cover shadow-lg group-hover:scale-105 transition-all duration-700" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuZwkWN6K1AWkV2N86pS_tRdKdAnmzKXnDDeN4O5ToDxF6sWTI1de-o59zrz2itIGgdmQ7YeHoHmgUxSKJDiAnqtAyA9QWMFek6KDCmFod4l1UO1mcOFRML-9Vd_yG-YSkPFL4XbG_htlFL5siqlBSz6SkKCzFdIAMvm9Gn6rAfKiIYzcbKlMXDP1b2xrTIE9ZrqOdUfR2O--USM5xIgg2Gb9JSnXaVqX8E5W9RslOAmKVGuFSw40hKbRBpeQ3UDzbvFpVLlcavbII"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
