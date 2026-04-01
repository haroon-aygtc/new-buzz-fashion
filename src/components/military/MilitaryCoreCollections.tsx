import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

interface CollectionCardProps {
  image: string;
  title: string;
  label: string;
  staggered?: boolean;
}

const CollectionCard = ({ image, title, label, staggered }: CollectionCardProps) => (
  <div className={`group cursor-pointer ${staggered ? 'md:mt-32' : ''}`}>
    <div className="aspect-[3/4] overflow-hidden mb-8 bg-surface-container-low relative">
      <img 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
        src={image} 
      />
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
    <div className="flex justify-between items-end border-b border-outline-variant/20 pb-6 transition-colors group-hover:border-primary">
      <div>
        <h4 className="font-headline text-2xl mb-1 italic tracking-tight">{title}</h4>
        <p className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary opacity-60 font-bold">{label}</p>
      </div>
      <span className="material-symbols-outlined text-primary text-3xl group-hover:translate-x-2 transition-transform duration-500">
        arrow_forward
      </span>
    </div>
  </div>
);

export default function MilitaryCoreCollections() {
  return (
    <SectionWrapper>
      <div className="max-w-[1920px] mx-auto px-8 md:px-12">
        <Reveal>
          <div className="flex items-center gap-8 mb-24">
            <div className="h-px bg-primary/20 flex-grow"></div>
            <h2 className="font-headline text-3xl md:text-4xl text-center px-4 italic tracking-tight">Core Collections</h2>
            <div className="h-px bg-primary/20 flex-grow"></div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
          <Reveal delay={0.1}>
            <CollectionCard 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDAENBY5-UH3g38zLcSbOUs42BeV_CAzsaP-g2OsZ-lOMqLcHrl_JwChGY_U8ydugCRFXPgpH6Ugjg2O2qklN8sR7Q1E5YBKeGHjM1v4G_RjfdMZk3NELk2ZALp7DD8ycQZzVeqY9nXcL4YZQAq6DsOYT7DU_7-XgKtGKigevb_NvRhpzBCCslVKYaGhCycwT2yvIrxKA9idS7h1f3aKXDT484WtbYR7Xp4zMpZitJ20WuwRGEruMLQzdNfNEZoYFyDgubBefF7-Wp_" 
              title="Tactical Apparel" 
              label="Performance Series" 
            />
          </Reveal>
          
          <Reveal delay={0.3}>
            <CollectionCard 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBYPrvimKAUzZZKkQTtx6gG5l4U5Q3XOnG8lc_1uBAqaDlarkNQBKbiJGFrx5OH5Wl6yf2XEaZJ3friMcpgG6j6uY3LntzUXGpuZwELmWh8zoGOBlSNjjxz1HAJWqjoBZ7IjSkxTX6000bO3evkH-Jv1cHTh6-siIsjH33Zvf6kKCg0Bbojz2Pmgm0XjeBtYwHDk734WyfdosIH7PlA3mL7CpvR8mk5e6iBeeGyTWMGqY5fozJLqJkxo6TW_NC_2br1O639GCtRKnNO" 
              title="Officer Dress Uniforms" 
              label="Authority Series" 
              staggered
            />
          </Reveal>
          
          <Reveal delay={0.5}>
            <CollectionCard 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuAkbFZg1cxB1zapBwYXn48y3VOqd2q5LKLXXJXMsgXPX1diSLkIYIZeZRrR42LYGcMHsCg1mpInXkos8IXoA6JGLRXyPFxIsE7FAIHqHDvVoDEKh-LREGBRI_t2OA6qALsWNyrspTPfXzLSNGSm9T5jncpjNoAAV9Vb0gQJHtQcX3geNjYXf3I9lfF-sIdChSLU3VNsV2HYLcMTeHFVJA0yFyQxu5qJ8u77ALMNZBuXnayzMVYfuh4UhxskTiMFlHJXwnOnLqICYVFV" 
              title="Field Equipment" 
              label="Essential Series" 
            />
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
