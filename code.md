<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;700&amp;family=Manrope:wght@300;400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-low": "#f6f3f2",
              "inverse-on-surface": "#f3f0ef",
              "on-background": "#1c1b1b",
              "primary-container": "#c5a059",
              "on-surface": "#1c1b1b",
              "inverse-surface": "#313030",
              "surface-container-highest": "#e5e2e1",
              "on-primary-fixed": "#261900",
              "outline": "#7f7667",
              "error-container": "#ffdad6",
              "surface-dim": "#dcd9d9",
              "primary-fixed": "#ffdea5",
              "surface": "#fcf9f8",
              "on-tertiary": "#ffffff",
              "on-tertiary-container": "#3a3b39",
              "on-secondary-fixed-variant": "#474747",
              "on-secondary": "#ffffff",
              "secondary-fixed": "#e4e2e1",
              "surface-bright": "#fcf9f8",
              "surface-container": "#f0eded",
              "secondary-fixed-dim": "#c8c6c5",
              "error": "#ba1a1a",
              "background": "#fcf9f8",
              "secondary": "#5f5e5e",
              "on-tertiary-fixed": "#1a1c1a",
              "on-primary-container": "#4e3700",
              "on-tertiary-fixed-variant": "#464745",
              "on-secondary-fixed": "#1b1c1c",
              "on-primary": "#ffffff",
              "outline-variant": "#d1c5b4",
              "surface-variant": "#e5e2e1",
              "surface-container-high": "#eae7e7",
              "primary-fixed-dim": "#e9c176",
              "tertiary-container": "#a5a5a3",
              "on-error-container": "#93000a",
              "surface-container-lowest": "#ffffff",
              "on-surface-variant": "#4e4639",
              "on-primary-fixed-variant": "#5d4201",
              "inverse-primary": "#e9c176",
              "tertiary-fixed-dim": "#c7c6c4",
              "secondary-container": "#e4e2e1",
              "on-error": "#ffffff",
              "primary": "#775a19",
              "surface-tint": "#775a19",
              "tertiary-fixed": "#e3e2e0",
              "tertiary": "#5e5f5c",
              "on-secondary-container": "#656464"
            },
            fontFamily: {
              "headline": ["Noto Serif"],
              "body": ["Manrope"],
              "label": ["Manrope"]
            },
            borderRadius: {"DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
      }
      .perspective-lg {
        perspective: 1000px;
      }
      .text-shadow-subtle {
        text-shadow: 0 2px 4px rgba(0,0,0,0.2);
      }
      .nav-link {
        font-family: 'Manrope', sans-serif;
        font-size: 10px;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        font-weight: 500;
        transition: color 0.5s ease;
      }
    </style>
</head>
<body class="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
<!-- TopNavBar Component -->
<nav class="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-stone-100">
<div class="flex justify-between items-center w-full px-12 py-5 max-w-screen-2xl mx-auto">
<div class="text-xl font-bold tracking-[0.3em] text-stone-900 font-headline">
                NEWBUZZ
            </div>
<div class="hidden md:flex items-center space-x-12">
<a class="nav-link text-primary" href="#">Heritage</a>
<a class="nav-link text-stone-500 hover:text-primary" href="#">Atelier</a>
<a class="nav-link text-stone-500 hover:text-primary" href="#">Collections</a>
<a class="nav-link text-stone-500 hover:text-primary" href="#">Sustainability</a>
</div>
<div class="flex items-center space-x-8">
<button class="text-stone-900 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]" data-icon="search">search</span>
</button>
<button class="text-stone-900 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]" data-icon="shopping_bag">shopping_bag</span>
</button>
</div>
</div>
</nav>
<main class="pt-0">
<!-- Hero Section -->
<section class="relative h-screen flex items-center justify-center overflow-hidden bg-stone-900">
<div class="absolute inset-0 opacity-60">
<img class="w-full h-full object-cover" data-alt="Cinematic close-up of an antique wooden textile loom with dramatic side lighting casting long shadows on woven ivory fabric" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi0pZ9I5sDGSuvHbSb9mo-chNzc0EFW5JxGTd8rVskDR8LqxULs7gaQrFmRp1mDWyWG2wopgTI9iYzzuCop65tp8ubbyc71LwLxv4wsJ8DMTDH591qHAgHBOpqejiYkJrNEQ6QuV8bl2SGtjfgDtOyJFv-enh9aUDlhyw689Ht9dtRhVr_PMi2xGjhhcH10EbmM0_3rWpLcuQSmdF9BJNOmFOQco0ow3nMFhKgSfIczM9yPuPhMw5CSuE7jbFSsKyUaC9P94jGKE60"/>
</div>
<div class="relative z-10 text-center px-6 max-w-5xl">
<span class="block font-label text-[11px] tracking-[0.4rem] uppercase text-primary-container mb-6">Established 1924</span>
<h1 class="font-headline text-6xl md:text-9xl text-surface leading-tight tracking-tight mb-8 drop-shadow-2xl">
                    Our <span class="italic font-light">Heritage</span>
</h1>
<p class="font-headline text-xl md:text-2xl text-surface/80 italic tracking-wide max-w-2xl mx-auto">
                    A Century of Artisanal Excellence and Unwavering Commitment to the Craft.
                </p>
</div>
<div class="absolute bottom-12 left-1/2 -translate-x-1/2 text-surface/50">
<span class="material-symbols-outlined animate-bounce">keyboard_double_arrow_down</span>
</div>
</section>
<!-- The Origin Story -->
<section class="py-32 px-8 bg-surface">
<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
<div class="lg:col-span-7 relative group">
<div class="aspect-[4/5] overflow-hidden bg-surface-container-low shadow-2xl">
<img class="w-full h-full object-cover grayscale opacity-90 transition-transform duration-1000 group-hover:scale-105" data-alt="A vintage sepia-toned photograph of a skilled artisan spinning thread on a traditional wooden wheel in a sun-drenched workshop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0PxNdFbJ6FrkLzxDuvQOggXFm3QhnZ84itK0KJaVV7DVlw6HHcq_fuC9vpBfL7WR5fSKDrc4zPh4Forvrr5PAeBFauYOOXM3fD7jNQ1fXeQf2ZY37fs0TlaJd0CeBWo0QF1fJ-vr4CG7YhTc6w5CK8-32BV-slds5TqHagSrBlqULAldq0WYD7GijX4iHPKKGx7DAc26u0p1g-jz8EHw8OEEbdJX1iCYkZnRTXkzewDXsqXpi4CPlUX7NXZ_9zEShCVkcpZuh057b"/>
</div>
<div class="absolute -bottom-8 -right-8 w-64 h-80 hidden md:block border-8 border-surface bg-surface-container-highest shadow-xl">
<img class="w-full h-full object-cover" data-alt="Macro detail of a single golden thread being threaded through a vintage needle, dark charcoal background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjOHuzgUL7er6TJ4vbiNGk0Sm6wzn-Me3WprzTj9wK-JrpmIunXJcfTads8biwi32612mU9OSKm0r2rH60RFA7s9HLgmDMnokpTRDRhF2nnn-upQvffpYu3lIC1iXrljWKrbwlDqCbm9LyIyGdbz3H5vXiuBikO_oXk2hT3GIl_SzGVIR4LMN_e9EnfyMU6Wg_kJhBbWeu0Dr03XaNkMzN08CO72YMimRJ2tWxOPmyhJoUevBqwbwoZJnW1xsVlRRpVOHBhWPLz_31"/>
</div>
</div>
<div class="lg:col-span-5 flex flex-col justify-center">
<h2 class="font-headline text-4xl md:text-5xl text-on-surface mb-8 leading-tight">
                        The First <span class="text-primary italic">Thread</span> Spun
                    </h2>
<div class="space-y-6 text-secondary leading-relaxed text-lg font-light">
<p>It began in the quiet corners of a small coastal atelier, where the rhythm of the loom was the heartbeat of the village. Our founder believed that a garment was not merely fabric, but a living narrative of the hands that shaped it.</p>
<p>With a single spool of fine-spun silk and a vision of global elegance, Newbuzz Fashions was born. Every stitch since 1924 has been a testament to that original oath: to never sacrifice the soul of the craft for the speed of the machine.</p>
</div>
<div class="mt-12">
<button class="bg-primary text-on-primary px-10 py-4 text-[10px] tracking-[0.2rem] uppercase font-bold hover:bg-primary-container transition-colors duration-500 rounded-sm">
                            Read the Annals
                        </button>
</div>
</div>
</div>
</section>
<!-- Global Expansion Timeline -->
<section class="py-32 bg-surface-container-low">
<div class="max-w-7xl mx-auto px-8">
<div class="mb-24 text-center">
<h2 class="font-headline text-4xl md:text-5xl text-on-surface mb-4">A Century of Movement</h2>
<p class="text-secondary tracking-widest uppercase text-[11px]">Mapping our Global Footprint</p>
</div>
<div class="relative grid grid-cols-1 md:grid-cols-3 gap-0 border-l border-primary/20 md:border-l-0">
<!-- 1954 -->
<div class="relative p-12 group">
<div class="absolute top-0 left-0 w-full h-px bg-primary/20 hidden md:block"></div>
<div class="mb-8">
<span class="font-headline text-7xl text-primary/10 group-hover:text-primary/30 transition-colors duration-500">1954</span>
</div>
<h3 class="font-headline text-2xl mb-4">The First Atelier</h3>
<p class="text-secondary text-sm leading-loose">Opening our doors in Milan, merging traditional Eastern weaving with the structural precision of Italian tailoring. A new language of luxury was born.</p>
<div class="mt-8 flex items-center text-primary">
<span class="h-px w-12 bg-primary mr-4"></span>
<span class="text-[10px] uppercase tracking-widest font-bold">Inception</span>
</div>
</div>
<!-- 1982 -->
<div class="relative p-12 group bg-surface-container-highest md:-mt-12 md:mb-12 shadow-2xl z-10">
<div class="mb-8">
<span class="font-headline text-7xl text-primary/20">1982</span>
</div>
<h3 class="font-headline text-2xl mb-4">Crossing Continents</h3>
<p class="text-secondary text-sm leading-loose">Our textiles reached New York and Tokyo. Newbuzz became the silent architect behind the world's most prestigious fashion houses, bridging cultures through fiber.</p>
<div class="mt-8 flex items-center text-primary">
<span class="h-px w-12 bg-primary mr-4"></span>
<span class="text-[10px] uppercase tracking-widest font-bold">Expansion</span>
</div>
</div>
<!-- 2024 -->
<div class="relative p-12 group">
<div class="absolute top-0 left-0 w-full h-px bg-primary/20 hidden md:block"></div>
<div class="mb-8">
<span class="font-headline text-7xl text-primary/10 group-hover:text-primary/30 transition-colors duration-500">2024</span>
</div>
<h3 class="font-headline text-2xl mb-4">The Digital Frontier</h3>
<p class="text-secondary text-sm leading-loose">Launching the Digital Atelier. We now use blockchain to trace every thread back to its source, ensuring 100% transparency and sustainable luxury for the modern era.</p>
<div class="mt-8 flex items-center text-primary">
<span class="h-px w-12 bg-primary mr-4"></span>
<span class="text-[10px] uppercase tracking-widest font-bold">Evolution</span>
</div>
</div>
</div>
</div>
</section>
<!-- The Master's Touch -->
<section class="py-32 bg-surface">
<div class="max-w-7xl mx-auto px-8">
<div class="grid grid-cols-1 lg:grid-cols-2 gap-24 items-end">
<div class="order-2 lg:order-1">
<div class="space-y-12">
<div class="border-b border-outline-variant pb-12">
<h3 class="font-headline text-3xl mb-6">Arabwear Artistry</h3>
<p class="text-secondary font-light leading-relaxed">Our roots in textile trading allowed us to master the delicate art of intricate embroidery. Each garment requires over 400 hours of hand-work, utilizing techniques passed down through six generations of master weavers.</p>
</div>
<div class="border-b border-outline-variant pb-12">
<h3 class="font-headline text-3xl mb-6">Textile Alchemy</h3>
<p class="text-secondary font-light leading-relaxed">We don't just source fabrics; we engineer them. Our proprietary amber-silk blend mimics the soft glow of the desert sun, a signature of Newbuzz Fashions that remains unmatched in the industry.</p>
</div>
</div>
</div>
<div class="order-1 lg:order-2">
<div class="relative aspect-square">
<img class="w-full h-full object-cover rounded-sm" data-alt="Extreme macro shot of intricate gold embroidery on deep charcoal fabric, showing the fine texture of every individual thread" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6l49BjwD-W3Bm_-5ZDlHDlIDIHYCpS-QvGEj-dPh9bXbeobLa2aVkjGXvbj0Voj3LJtet-a9p4oL-i8AK7pG6VqfcwImYkxnvkKF95LLKAGhijHw6YSsPTHQMGQZTVzS1uWFabIDvZw0cy_ygFzQUxGqSAdnompaIO8T96Q1eXuuvcGOdf4TpfkfSlQeTL_WPa731g1lyw2SlVgkgygdwkfyyHpMEfn_K6kG2jE-CQ0YuCzrLTBjZl4DwnqZLrI2MrMOtGZ_ey2vV"/>
<div class="absolute -top-12 -left-12 bg-primary-container p-8 text-on-primary-container hidden xl:block">
<p class="font-headline text-5xl mb-2">400+</p>
<p class="text-[10px] uppercase tracking-widest font-bold">Hours per Masterpiece</p>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- Legacy of Innovation -->
<section class="relative py-32 bg-stone-900 text-surface overflow-hidden">
<div class="absolute inset-0 opacity-20">
<img class="w-full h-full object-cover" data-alt="Modern minimalist warehouse with architectural concrete pillars and soft warm lighting, representing high-end logistics" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa-FVMODr4Ft3JAJai9_JqAxeif_qI00UznXfDzJkC5CSfnO6c-yZOgeRQW0HTdF_6MbOxbMRuHQWhx_K0VUvOoJwWaIw193upm5xTLTalzv7uFuRI6jWfFCca_TG2Bkd6e0tuhuK-DLaXz0pO-9bZGI5c2_QMj_t4UWG1mBeuGNRFengbnzC7yzC_XUK_M_7PLbvw4xtQIpCwwL-zaPQpQyjxTD2IGMHTBWvlIW2KLMm5FbYekj8xednHdSZbH1Anrq-w_CNIIPbU"/>
</div>
<div class="max-w-5xl mx-auto px-8 relative z-10 text-center">
<h2 class="font-headline text-4xl md:text-6xl mb-12">Bridging Eras</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
<div class="space-y-6">
<div class="flex items-center space-x-4">
<span class="material-symbols-outlined text-primary text-4xl">eco</span>
<h4 class="font-headline text-xl">Sustaining the Source</h4>
</div>
<p class="text-surface/60 font-light leading-relaxed">Our innovation lies in our return to nature. By funding organic silk farms and implementing circular logistics, we ensure the heritage we cherish today thrives for the century ahead.</p>
</div>
<div class="space-y-6">
<div class="flex items-center space-x-4">
<span class="material-symbols-outlined text-primary text-4xl">precision_manufacturing</span>
<h4 class="font-headline text-xl">Mechanical Precision</h4>
</div>
<p class="text-surface/60 font-light leading-relaxed">Modernity is the servant of craftsmanship. We use advanced climate-controlled shipping to preserve the integrity of our most delicate fibers from the loom to your wardrobe.</p>
</div>
</div>
</div>
</section>
<!-- Call to Action -->
<section class="py-40 bg-surface">
<div class="max-w-4xl mx-auto px-8 text-center">
<div class="mb-12 h-px w-24 bg-primary mx-auto"></div>
<h2 class="font-headline text-5xl md:text-7xl mb-12 text-on-surface">Become Part of the <span class="italic font-light">Archive</span></h2>
<p class="text-secondary text-lg mb-16 max-w-xl mx-auto">The story of Newbuzz is still being written. Join our circle to receive exclusive invitations to heritage exhibitions and atelier previews.</p>
<div class="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
<button class="w-full sm:w-auto bg-primary text-on-primary px-12 py-5 text-[11px] tracking-[0.3rem] uppercase font-bold hover:bg-on-background transition-all duration-700">
                        Explore the Archive
                    </button>
<button class="w-full sm:w-auto border border-outline-variant px-12 py-5 text-[11px] tracking-[0.3rem] uppercase font-bold hover:bg-surface-container-low transition-all duration-700">
                        Join the Legacy
                    </button>
</div>
</div>
</section>
</main>
<!-- Footer Component -->
<footer class="w-full bg-stone-50 pt-24 pb-12 px-8 border-t border-stone-100">
<div class="max-w-7xl mx-auto flex flex-col items-center">
<div class="mb-16 text-center">
<div class="font-headline text-2xl tracking-[0.4em] text-stone-900 mb-4">NEWBUZZ FASHIONS</div>
<p class="text-stone-400 font-body text-[10px] tracking-[0.2em] uppercase">Est. 1924 • Artisanal Excellence</p>
</div>
<div class="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 mb-20">
<div class="flex flex-col items-center md:items-start space-y-4">
<span class="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-2">The House</span>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Heritage</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Atelier</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Sustainability</a>
</div>
<div class="flex flex-col items-center md:items-start space-y-4">
<span class="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-2">Client Services</span>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Contact Us</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Boutiques</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Care Guide</a>
</div>
<div class="flex flex-col items-center md:items-start space-y-4">
<span class="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-2">Legal</span>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Terms of Craft</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Cookie Policy</a>
</div>
<div class="flex flex-col items-center md:items-start space-y-4">
<span class="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-2">Social</span>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Instagram</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">Vimeo</a>
<a class="text-[11px] tracking-wider uppercase text-stone-500 hover:text-primary transition-colors" href="#">LinkedIn</a>
</div>
</div>
<div class="w-full pt-12 border-t border-stone-200/60 flex flex-col md:row items-center justify-between gap-6">
<div class="text-stone-400 font-body text-[10px] tracking-[0.2em] uppercase">
                    © 2024 NEWBUZZ FASHIONS. THE DIGITAL ATELIER.
                </div>
<div class="flex space-x-8">
<span class="text-stone-300 font-body text-[9px] tracking-[0.1em] uppercase">All Rights Reserved</span>
</div>
</div>
</div>
</footer>
</body></html>