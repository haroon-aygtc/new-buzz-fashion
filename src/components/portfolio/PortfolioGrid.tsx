import React from 'react';
import Reveal from '@/components/ui/Reveal';

interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  link: string;
  staggered?: boolean;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "01",
    category: "Heritage",
    title: "Textile Trading",
    description: "Precision sourcing of premium fibers and raw materials from global artisanal hubs.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw80D9wzzIx5Rus7MzpOSktdqFyPAB7o0bsuCDENiRL13PAt92lWoWhNn0gM9mfTDo7RdvBoMi0NQntsNdb-UfdY0jy7--fDF-g6EKTqe4YvURg5E0XPxYI6t5j5irK7jy_lQgVkws1i12eddyUBy21mNJcier5EFYV6NrK92OJtUoowdU2yWHMFzLmuBTfKSK0CrlV_d_IrMbzdJw393ZnJh9_834pVlCVzxdLJ9pStPvoQcshXP8Z7P65lfrffM7MFtWV8gFSCO6",
    link: "#"
  },
  {
    id: "02",
    category: "Ready-to-Wear",
    title: "Readymade Garments",
    description: "Contemporary silhouettes crafted for the modern global wardrobe with impeccable finish.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkI3Bu9Rxr60wjylR4Naw_hz-Xs0RvwW0CEdeHOX3SEtZSrARMyxkTU9P5AxH0hkJbnsgcOamsQA9YCwuWk8ZFECVW6J35BwtlEldEVy66pqzuOoppLjmLyAK4sV3d6WWNNT7d7bEf4dl6P9rjnrjM93k0HIQreg1QY_Z_Fjt7NVqMH3_eJ_z3ZIkvfvPEdzS-rsn3FHLZrRIpDdr9pKbbi-UtszgJfQTib5LSNPE1nAmrhpatTSZUz1Drb26p7gaehwEnQYUfPmpe",
    link: "/readymade-collections",
    staggered: true
  },
  {
    id: "03",
    category: "Cultural",
    title: "Arabwear Trading",
    description: "Honoring tradition through meticulously tailored regional attire and luxury textiles.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3AaZ2JdaZCEs78un5JNixVFJb-hEJ609Qfv9adwwKgNk3SpHRN0G_RcDuWn8vbhvBLzWAgYlmUTSDAmN-yVRvmt5ldDeHRSpN1N6Q4VH4i08sXHlpYRrb99ixS2Lu3x_cySNwI77uZ6DZtP83_kbJZ18dbKKZOS6Lo-WGJzd5Dr8R7fB63T613pUu_nujNTRMaLvEJyz0oWBKEm9Y8wcLSoQoHLI6GSqX3S0M5-1CGw79m7mh7cWdUMjpKPDEwEEG45EGJQn5cb41",
    link: "#"
  },
  {
    id: "04",
    category: "Accessories",
    title: "Handbags & Leather",
    description: "Architectural accessories defined by artisan leatherwork and enduring design.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnwBuUv7rM1kHLVJW_lQs1VddRhpO5R8oLi6tqpqJyFMke75ZSWXVwYMk8SAmoEF48qf7WCTTaSL93FL_4hFhcDq06YCbwVubys1YvebyW-tjnfiRGkFD2mzzsrTMhammdyPzPknLf0PfRqrCAJnRSElp9O_Cec41jFgBgX7VAnzNyc2lcywu-leaKnR6AbLQCR768VGujzCGnrekMEjOtjw7coYS_swk_Ynh1doTn5Y5Ypc9KH3fkYC-S5q_HlzjVkOrX0f-p3x3f",
    link: "#",
    staggered: true
  },
  {
    id: "05",
    category: "Technical",
    title: "Protective Garments",
    description: "Safety redefined through high-performance materials and ergonomic engineering.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjqLNzRfdwXfqH4SstJaN2P_wc_spi23QfFSzoKlPsmVbaL2s591Bf8gQuwudzYG9pJcQGQLbzeNndUoBFC0O6vk2jZ_36hvysXy_FLIiMKkffBYk15ESzFYZvr60cQBgsi0HME98wA4BmAhherDbmJSLuCe6S4pGOfURWz3ldJapOVGQN68AIhgDrIFL0NjztI3CJZ_rTFokeCyqQ7DMs37ySNzlEYVEXeLD31mZtP_sXXbdxhpOxCNjm6nopCewK38OknUCZhAw_",
    link: "/protective-wear"
  },
  {
    id: "06",
    category: "Defense",
    title: "Military Clothware",
    description: "Rigorous standards for high-stakes environments, combining durability with mobility.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfEVnJMB4WmRoNw3wd1iF4szPaKAx7tjfqe1KJ8s5dym6gsuw1Zg5HKqlIZISqo0fkmkwcujDiMURAcfjdaS0bkUKk3Qt52fBL89ysVnljzSz-qHpdLluvpB34Q_Isj9YfmOc1tr6nl_gsU3SmOtK3UcSB1js6YzD22H2Ei7h_e-4BoNHitB2xeUFgkZVLIXMX1s5oL2TtU8sWUI1b8LfDkSsKPSyu5kSlO9p0KSQwzK_80xZVkH7a2h5lsqoaNFB_zGDK5Su-yVig",
    link: "/military",
    staggered: true
  },
  {
    id: "07",
    category: "Interior",
    title: "Blankets & Linens",
    description: "Elevating living spaces with the finest weave of linens and luxury comfort.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFWW8PUwN2nMQ5hZxpcBEjiSTS9gB_JTbc0d3Wdbqxmu0tKFje4wAeSjs2je8djzivcEwIjiKgopnGbw85MIUy1-hYBSgzv5cHTuRa2nJ9w4sC1xygL57dv4C5Me2XktcTlf4jbUZ55WxKDkNUoFHRTK5FcxJlU0i3jLJmuML967lqkxhlj3uivWWMaTJSAwNPtM_WbUlrF_XIf1jdJM5T1kwyVODtu2O5K4PjbqaGB38c5y9R44ulFxWxLamUxcIW6El-WaAS9mvi",
    link: "/linens"
  },
  {
    id: "08",
    category: "Corporate",
    title: "Uniforms Trading",
    description: "Cohesive brand identity expressed through tailored professional outfitting.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRAnSYEEKeEYEV-ejRledjiTHVX8DZUVDWNii408NrMvibuVnvDBATogfuoBJQvWZWB2F7lCQoenDINFWw0JANNAgOnRC_jhpKOgsk0Vh98z7_GC4YG9reVmmiVaim7hUfF0K6TPAsu-MAWKGkOgJCkw2TgAszf_BygLxC23R3pLAUhmwq9xLAfyEs67JTtuE0qZeiS7mhq9nsdpYjaKHUBHGp8af2hjeSbyBfMAEPZ78RSF71VP872ZH5F4l6hVxQ5cNu0nZ3La3Q",
    link: "#",
    staggered: true
  },
  {
    id: "09",
    category: "Specialty",
    title: "Babywear Trading",
    description: "Gentle textures and safe, hypoallergenic fabrics for the next generation.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDP5A6U4FPps_F_ZLMj2spJGbMrSEXHq1BTnGqcL6mKJX-T4MPM7tgfJIdNyyZ6gqzDPjYYlLBDx667fXJZx2sR_4e_oYA-kRjBCYqWdNYutPiXUFoKBtQtXz3gDE8jGQD1WdUvF4cguIiY7rEDSIjcWM04v6e3BVGW6X8bFsjPWH7FaG4tTp3WAqe6rYemdIG23-gNQoHxxR0RdZzxYeM4_aKMDkFjOioKXdxZ_WizlMNpdMmGb13SnqP2kCByLtLX7u_14pxNEKjM",
    link: "#"
  },
  {
    id: "10",
    category: "Step",
    title: "Footwear Trading",
    description: "From structured formal shoes to performance leisure, built for the journey.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9SUKovDZbOCL2c_D2FVRSTQEWIf-eYr3VtY0HiBqV6-02NBJ9XD2yq9Gfi3x8FnNo2o3lfcq-QfbZiqIzc45i2darI3jFuNhIxDaZ5M6XPQeSZkWQW1fRQVQc2aNW3ACYZjGUaznUncPIOb4SLgRGVh3K_E84nwxFB4UdAKiMM2gGhKeXIzeFU1KLm66_18-vaNyguTN_AMxXxrjox2kZGoABTccc71oylqRIDSQi_tp4cmOOOzh9YgLFQF3RLlz1FDRJOZgNbLvg",
    link: "#",
    staggered: true
  },
  {
    id: "11",
    category: "Support",
    title: "Clothes Hangers",
    description: "The invisible architecture of fashion—premium solutions for garment integrity.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7aoYSM02fi0wh-is5ZjOefP3i9UHOS6KAW8jppR0SKFxgzIW3MuZYGA3k1nDiv7pmBduKYt7h4UsjO9r7MIQHTACqphHAz-60XOCR9BAoKP-Pe5JU4a3eXRT_sEk4CYYM6_FSRJThqWnDRTydKTsOkxklAmEB1DggrOFaVfqlH_1J-60H59JtA2oLvIcjOUKE65XMt02jJOfhzOqhDqaBhaTuGezuajGX3VADB2LtrVkv1XY1W-K8xLcrVDnUXD5aJe8nAnJD-m7P",
    link: "#"
  },
  {
    id: "12",
    category: "Voyage",
    title: "Suitcases & Travel",
    description: "Engineered for the elite traveler—balancing resilience with effortless sophistication.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEO1vVgJUPGr5JJI1ynoopv5ATTVuVh5s0Ni6MPpPYSdOM9uyRuSsKLWIsuTSFtt-nrTgMVptwVomDZjIWYRnsQYxm64CFPiy_S5cjh8ZPVuvryzeetm_qYDO8mNqtlYsSk8cnsSwEWz1KlX1S2O-GC64sOoSNvTnGcEwUhN8MAXcS99qQRxiqysEyzMNhtRfR1pt8yJdyOWdNud8Fm2shfVjJcmcZON0FZSR-n2ZIZ9OvofpngBROL0NL5iBSPfNYEryQ92bDYBsy",
    link: "#",
    staggered: true
  }
];

export default function PortfolioGrid() {
  return (
    <section className="max-w-[1920px] mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-24">
        {portfolioItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1}>
            <div className={`group cursor-pointer ${item.staggered ? 'lg:mt-12' : ''}`}>
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-6 relative">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={item.image} 
                  alt={item.title}
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <span className="font-label text-[10px] tracking-[0.2em] text-outline mb-2 block uppercase">
                {item.id} / {item.category}
              </span>
              <h3 className="font-headline text-2xl italic mb-3 text-on-surface">
                {item.title}
              </h3>
              <p className="font-body text-sm text-secondary leading-relaxed mb-6 max-w-[90%]">
                {item.description}
              </p>
              <a className="font-label text-xs uppercase tracking-widest text-primary hover:text-primary-container transition-colors flex items-center gap-2" href={item.link}>
                Explore {item.id === "02" ? "Collection" : item.id === "03" ? "Heritage" : item.id === "04" ? "Atelier" : "Sourcing"} 
                <span className="material-symbols-outlined text-sm">east</span>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
