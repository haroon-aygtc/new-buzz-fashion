import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function HeroSection() {
  const bg = (
    <div className="absolute inset-0 z-0">
      <div className="grid grid-cols-3 h-full w-full gap-4 opacity-30 transform -skew-y-12 scale-110">
        <div 
          className="h-full bg-cover bg-center rounded-sm animate-float" 
          title="close-up of floating silk fabric in golden tones with soft studio lighting and ethereal movement" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBkEH2Lpuhs16Yw-1DvJ76UVHZlhX6L6lVH7Kn2nsg8jtxxBCKhX0n1O7Hw3JD0Q1RuqTzyiO-gqHZahllhDgcuW4_WYS7WBIs_Xmq9xgBCUGj45s1GzDOLRC_MsphMRCP8TXf89g25f72z4QBjHWfzy-z9iYsS9DNiCZq6qvSjPMnKGWJaVXk8t2cbcUAIqRoLnvCsOBfxr0C8oMgIcpElRV4PDGUP9kwtHqNwjAXLXHTwnD3-4nig5wpazu9tXtev9cxH8i-KfpvE')" }}
        />
        <div 
          className="h-full bg-cover bg-center rounded-sm translate-y-24 animate-float" 
          title="architectural shot of a high-fashion atelier with draped fabrics and minimalist luxury interior design" 
          style={{ animationDelay: '1s', backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDE5YOi4RwEG77-ammE-S6j8EOvR2pBvcdz3TzqJD2I8W1x82S-ZxWdOTX9MsnvZqYrn3WtPPUOwJ82i-XESynXecEXzEx_z38A6iIIpTradHNmatmMsU08UrvamNX2EdSqwR2zwSvEhXgyDoZ3FsleWo6o-FpHb6zFYnZfZm39HmerLgsqeifhFFTh87pmd8lGRDxsfMiNN6Vv-fRmx_H5F5IchV831X3lcfE7RGVGgl6NPcNpX3HH1VbRaCWN1YI_fqMIREoYlm_d')" }}
        />
        <div 
          className="h-full bg-cover bg-center rounded-sm -translate-y-12 animate-float" 
          title="macro shot of high-end textile textures including cashmere and wool in neutral ivory and charcoal colors" 
          style={{ animationDelay: '2s', backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfWzT2XYTKaS0f2sPPCWxaSE9jzzO9othYyaJSeydTBLC9mlfvs8NXbcFzALj-yxSQ1LC3veOsqnLrjDItZSF6yb3OJ4bXVoHIxSqWf7StjqrA0GIwbpPQyKygMD2f5xNGcEsEgR36f4C1KZnHpDm2GuvDfoLnk3VWXO0gMOWU49jXBtYx-DgwIUln8vgMkJdinu3TTJAHxj-vAitt9IgKMQgk_WCB69EevD5PgH_i5klTJxwAl3qIAoPDuCDIESrWK39myT2GXNW5')" }}
        />
      </div>
    </div>
  );

  const buttons = (
    <>
      <button className="px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold rounded-sm hover:-translate-y-1 hover:shadow-2xl transition-all duration-500">
        Explore Collections
      </button>
      <button className="px-10 py-5 bg-transparent border border-outline-variant/60 text-on-surface font-label text-[10px] uppercase tracking-[0.4em] font-bold rounded-sm hover:bg-surface-container-highest transition-colors hover:-translate-y-1 duration-500">
        Our Heritage
      </button>
    </>
  );

  return (
    <SharedHero 
      label="Established Legacy"
      titleLine1="A Global Legacy in"
      titleLine2="Fashion & Textiles"
      description="Crafting excellence through decades of artisanal mastery and global supply chain innovation. We define the intersection of heritage and modernity."
      buttons={buttons}
      bottomLabel="Paris • Milan • Dubai • Tokyo"
      background={bg}
    />
  );
}
