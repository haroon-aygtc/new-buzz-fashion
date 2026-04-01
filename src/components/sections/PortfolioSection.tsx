import React from 'react';
import Reveal from '@/components/ui/Reveal';
import ServiceCard from '@/components/ui/ServiceCard';
import Link from 'next/link';

import SectionHeader from '@/components/ui/SectionHeader';

const servicesBlock = [
  {
    title: "Textile Trading",
    desc: "Global sourcing of exquisite Newbuzz-certified fibers.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRETiYQvs6kL3-B0tVA_ZgrSbDDYzQuLGj6i5ZZuKpOWimLTr8qOBQ1RlxZBKvHsTMrUEQfVF96P37liRT0jXwbOEE0xiDdTJ5pQPPhx1VQLQ5yhNG4VBvPOiMjtqfKA5jenuclax8XkJmHHWToTVG5-PlbxkpsbbEZFCkWLytA92MpiHHTAgrGXocLy9okzoLZc54xv3GPbeFXKMxyXorOE200YjIHzWI2x8Aqg5946Q5drkkbm77J6R6yTZdBfVr-VHxFxf49VuZ",
    shimmer: true,
    href: "/textile-trade"
  },
  {
    title: "Garments",
    desc: "Newbuzz Readymade tailored excellence.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4AMAtD4USubrY3Y9Oe0rFTh6UETL7LEGGacOMUcxrPjUZspufjF-jEetnbagdOWFczBSej7RyGrjUzbLkrCuEkjcTmp7jDGBK-yIQh6aE1rsa4tvdqrGVLe5LVgnW1ZgsEohRNZ2Wvu-jGcNNOzlX4Ofv_lg2bN2fSK-K9mBrCW6h4gT2aDbG6MYN_B6dqTn629OQB0lgV6TmOHu1i9EgFnbTr8WtCsk8aho8imHL_MneJiehXffq82E4c29E886wPweXGyRohpQZ",
    shimmer: false,
    href: "/readymade-collections"
  },
  {
    title: "Arabwear",
    desc: "Honoring cultural heritage in fashion.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtQiGAsj4Kf84ivtrxORdIIKsAypd9yROEHUJnbPaM5qJtdUCOyJKMNcWdIXuYG2K0hmwyiKW29ce5VUjunEw3-n5BPoGyHhuw1nhaOf5JNNodakSc29Mr9TN4JPEFStqFYXJ-genCAvMW7u0V9vwhZLo9oAMMQg1NX9NYxivN_V_w1qaiWB1p6CZ_iDB_jT1Uv_tSKynYnQzIy5Oo1X8Cnq2kOHKxrKNIgmsd0JS5zX3Mk8ZZTPFy6WuaNlGOy47kMXESW2pSYkSO",
    shimmer: false,
  },
  {
    title: "Leather",
    desc: "Fine skins and masterful Newbuzz tanning.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWLQo_g1KycyTX6seTmthZWgoOD0gky7ip79E6lO7cariXiJqo2G-mgwmZJKdhTukcBW-LG6vayeNp_0NC_socYJBJ5Y21_6Ds6AoxFq_DQRvKJiGcgUN4HFi0EWOguypGfWyCNq3CrC4Yh7B3FZdGtWq7IQfYXcTmfjIZgYoLttXXUsf06hDBSmdODMUEJdHZ-w5WaII-8Xo_73G0yAXk1k86nQTIWggbP_wRALbBfeLTtXuJuik2e0H8C5DFyrN3_a35YD8zCsv_",
    shimmer: false,
  },
  {
    title: "Protective Wear",
    desc: "Safety through elite tactical tailoring.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaV3g8GL0oyXKT4SMuFZfn_njSNGIiCD_12nkc9m5e6I_M7HlyJlRvGlqFoSENdyo8nfjJmToMOCNFRLi9ygomwjAKMmX-Q03jQapjOQKeI6V4zgPvhW40gEgwC-aRKIYpNfEK9IutzcEY9hDBUwhOu1obmbL6g--s6NNQKWEF8D94BBD32_agRRQiMCfS-HmfSYj7waiYYCC0kg_In399YyrE8YZOOvXCdQFDo27QRd32lAXWeg4ftGUTZX_dpiP_na2tCIA2qnAm",
    shimmer: false,
    href: "/protective-wear"
  },
  {
    title: "Military",
    desc: "Precision engineering for global tactical theaters.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRZWf6KZg5aoIHRhvaBb-7qSGqYFfcusjEBZZH5bBa2TtBgAqAVR2vhUjvCO5CARmiMPskXPA9BXponwnaejo8ieUr4D3-l-FAeXxMGGO25luKMHNNJH2Yha5qS6acjmcdLk9UXlNL3qsh5kuj3IO3C9a9glEdcwMHk01OkPeVUNc4fW3HaUS-qqmb1KGJNMUlGr_2-EvyJH_x1ov8UIDWFtDUakvmHejL6ullz3mtE-x6a8SduRdGQ0Id8q9IFqG_5t6DQnuCSgOV",
    shimmer: false,
    href: "/military"
  },
  {
    title: "Linens",
    desc: "Hospitality and Newbuzz Home elegance.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzA6RVz3Ioo2Sy25yAPNqWsILldW1g0lq66Fd9vKitEzBNC7paHBtnp_Lo_YaCzKshfYgoA4jTZOuf7qztdCNIHc1ZKrga1K9rAEmXWJmUf2ykiqDa8rIAk2Ho8815mbOQd_BWsKiQChdPewOWUIe93doSACKQ14nxLApy88VpiseAuO05DqOxejuYZJk27olXPd3Yv_tGPux990zFUrpjzDns3yrxGwJXrhE5ywA832ejx1B57zqHavCZQ30NpCI73qojnw_uuHrl",
    shimmer: false,
    href: "/linens"
  },
  {
    title: "Uniforms",
    desc: "Professional identity crafted by artisans.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7BA6xzIuyQCcMgZSRvOohTksK6IxHPLUXDdhatk8FFA7STsO72gAMAleAWCGoOp01Vg5PjlW4S_nWvu0x26Alfivy3X0VcyjRAZG32t2HqDCCJZu86KmQzBWtLSP-zC0NVAroCIqtNsPOwgmk1pNb63sF6e0-A8BJfohDeoCDA0_VY-SvTXoZEwaKUU3RNEgkU6lwZ6ym36hh-Ciyprdcq4fELiEiNWO8DkMPy1fy0UwyyvJwnSFaBADftvacIbNAYmLylLBsw2Pj",
    shimmer: false,
  }
];

export default function PortfolioSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 bg-surface">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal>
          <div className="mb-16 max-w-4xl text-left">
            <SectionHeader
              label="Newbuzz Fashions | Official Portfolio"
              title={<>Curated Services for the </>}
              gradientText="Global Elite."
            />
            <p className="font-body text-secondary text-lg leading-relaxed font-light max-w-2xl mt-8">
              The Newbuzz Fashions vertically integrated ecosystem provides bespoke solutions across the entire high-end fashion and textile spectrum.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 service-grid">
          {servicesBlock.map((service, index) => {
            const card = (
              <ServiceCard
                title={service.title}
                description={service.desc}
                bgImage={service.img}
                shimmer={service.shimmer}
              />
            );
            
            return (
              <Reveal key={index} delay={index * 0.1}>
                {service.href ? (
                  <Link href={service.href} className="block w-full h-full cursor-pointer">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
