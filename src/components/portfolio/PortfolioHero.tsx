import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function PortfolioHero() {
  const bg = (
    <div className="absolute inset-0 z-0">
      <div className="grid grid-cols-3 h-full w-full gap-8 opacity-25 transform -skew-y-12 scale-110">
        <div 
          className="h-full bg-cover bg-center rounded-sm animate-float" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBw80D9wzzIx5Rus7MzpOSktdqFyPAB7o0bsuCDENiRL13PAt92lWoWhNn0gM9mfTDo7RdvBoMi0NQntsNdb-UfdY0jy7--fDF-g6EKTqe4YvURg5E0XPxYI6t5j5irK7jy_lQgVkws1i12eddyUBy21mNJcier5EFYV6NrK92OJtUoowdU2yWHMFzLmuBTfKSK0CrlV_d_IrMbzdJw393ZnJh9_834pVlCVzxdLJ9pStPvoQcshXP8Z7P65lfrffM7MFtWV8gFSCO6')" }}
        />
        <div 
          className="h-full bg-cover bg-center rounded-sm translate-y-32 animate-float" 
          style={{ animationDelay: '1.5s', backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDE5YOi4RwEG77-ammE-S6j8EOvR2pBvcdz3TzqJD2I8W1x82S-ZxWdOTX9MsnvZqYrn3WtPPUOwJ82i-XESynXecEXzEx_z38A6iIIpTradHNmatmMsU08UrvamNX2EdSqwR2zwSvEhXgyDoZ3FsleWo6o-FpHb6zFYnZfZm39HmerLgsqeifhFFTh87pmd8lGRDxsfMiNN6Vv-fRmx_H5F5IchV831X3lcfE7RGVGgl6NPcNpX3HH1VbRaCWN1YI_fqMIREoYlm_d')" }}
        />
        <div 
          className="h-full bg-cover bg-center rounded-sm -translate-y-16 animate-float" 
          style={{ animationDelay: '3s', backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfWzT2XYTKaS0f2sPPCWxaSE9jzzO9othYyaJSeydTBLC9mlfvs8NXbcFzALj-yxSQ1LC3veOsqnLrjDItZSF6yb3OJ4bXVoHIxSqWf7StjqrA0GIwbpPQyKygMD2f5xNGcEsEgR36f4C1KZnHpDm2GuvDfoLnk3VWXO0gMOWU49jXBtYx-DgwIUln8vgMkJdinu3TTJAHxj-vAitt9IgKMQgk_WCB69EevD5PgH_i5klTJxwAl3qIAoPDuCDIESrWK39myT2GXNW5')" }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
    </div>
  );

  const buttons = (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <button className="px-12 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
        View Collections
      </button>
      <div className="w-24 h-[1px] bg-outline-variant/50 hidden sm:block"></div>
      <span className="font-label text-[10px] uppercase tracking-[0.3em] text-outline">Aurelian Standards</span>
    </div>
  );

  return (
    <SharedHero 
      label="The Digital Atelier"
      titleLine1="The"
      titleLine2="Portfolio"
      description="A curated showcase of our twelve distinct pillars in global fashion and textile commerce. From heritage weaving to industrial precision, we redefine the architecture of modern apparel."
      buttons={buttons}
      bottomLabel="Sourcing • Trading • Excellence"
      background={bg}
    />
  );
}
