import React from 'react';

export default function CategorySearch() {
  return (
    <div className="max-w-[1920px] mx-auto px-8 mb-24">
      <div className="relative group max-w-2xl mx-auto lg:mx-0">
        <input 
          className="w-full bg-transparent border-none border-b border-outline-variant py-4 pr-12 font-label uppercase text-xs tracking-widest focus:ring-0 focus:border-primary transition-colors placeholder:text-outline" 
          placeholder="SEARCH SERVICES & CATEGORIES" 
          type="text"
        />
        <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-primary">search</span>
      </div>
    </div>
  );
}
