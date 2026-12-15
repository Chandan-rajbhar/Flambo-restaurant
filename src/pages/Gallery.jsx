import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { ImageWithFallback } from '../components/Loading';
import { useHorizontalScroll } from '../hooks/useHorizontalScroll';

const Gallery = () => {
  const categories = ['All', 'Appetizers', 'Entrees', 'Seafood', 'Bar', 'Ambiance'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { containerProps, handleItemClick } = useHorizontalScroll();

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return RESTAURANT_INFO.gallery;
    return RESTAURANT_INFO.gallery.filter(
      (img) => img.category === activeCategory
    );
  }, [activeCategory]);

  const currentItem =
    selectedIndex !== null ? filtered[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((idx) => (idx > 0 ? idx - 1 : filtered.length - 1));
  };

  const showNext = () => {
    setSelectedIndex((idx) => (idx < filtered.length - 1 ? idx + 1 : 0));
  };

  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Category Filter */}
      <div
        {...containerProps}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-2.5 border-b border-[#ede4d8] cursor-grab active:cursor-grabbing select-none"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={(e) =>
              handleItemClick(e, () => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              })
            }
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#ed2433] text-white shadow'
                : 'bg-white text-[#571600] border border-[#e7dccb]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 gap-2.5 p-4">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-square rounded-2xl overflow-hidden border border-[#ede4d8] bg-white shadow-sm text-left active:scale-95 transition"
          >
            <ImageWithFallback
              src={item.src}
              alt={item.title}
              className="w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5">
              <p className="text-[11px] font-semibold text-white truncate">
                {item.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* In-App Lightbox Viewer */}
      {currentItem &&
        createPortal(
          <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 animate-screen-in">
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/70">
                {selectedIndex + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close viewer"
                className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <img
                src={currentItem.src}
                alt={currentItem.title}
                className="w-full h-full max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pb-safe">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white active:scale-90 transition cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center min-w-0 flex-1">
                <p className="font-display text-base text-white truncate">
                  {currentItem.title}
                </p>
                <p className="text-[11px] text-[#f5b041]">
                  {currentItem.category}
                </p>
              </div>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white active:scale-90 transition cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>,
          document.getElementById('flambo-app-overlay') || document.body
        )}
    </div>
  );
};

export default Gallery;
