import React, { useRef } from 'react';

const CategoryTabs = ({ categories, activeCategory, onSelect }) => {
  const scrollRef = useRef(null);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const handleWheel = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
    }
  };

  const handleMouseDown = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    const el = scrollRef.current;
    if (!el || !dragState.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 4) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const handleSelect = (cat, e) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    onSelect(cat);
    e.currentTarget.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <div
      ref={scrollRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-2.5 bg-[#faf6f0]/95 border-b border-[#ede4d8] sticky top-0 z-10 backdrop-blur-md cursor-grab active:cursor-grabbing select-none"
    >
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            type="button"
            onClick={(e) => handleSelect(cat, e)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer ${
              isActive
                ? 'bg-[#ed2433] text-white shadow-md shadow-[#ed2433]/20'
                : 'bg-white text-[#571600] border border-[#e7dccb] hover:bg-[#f2e9dc]'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryTabs;
