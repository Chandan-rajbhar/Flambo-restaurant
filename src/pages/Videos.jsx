import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Film } from 'lucide-react';
import FlamboReels from '../components/FlamboReels';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useHorizontalScroll } from '../hooks/useHorizontalScroll';

const ALL_VIDEOS = RESTAURANT_INFO.videos || [];

const Videos = () => {
  const navigate = useNavigate();
  const { containerProps, handleItemClick } = useHorizontalScroll();
  const tags = useMemo(
    () => ['All', ...new Set(ALL_VIDEOS.map((v) => v.tag))],
    []
  );
  const [activeTag, setActiveTag] = useState('All');

  const filteredVideos = useMemo(() => {
    if (activeTag === 'All') return ALL_VIDEOS;
    return ALL_VIDEOS.filter((v) => v.tag === activeTag);
  }, [activeTag]);

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-8 h-8 rounded-full bg-white border border-[#e7dccb] flex items-center justify-center text-[#571600] active:scale-95 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-lg text-[#571600] leading-tight">
              Flambo Kitchen Reels
            </h1>
            <p className="text-[11px] text-[#6e5a4f]">
              Tap any video to watch full screen
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ed2433]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#ed2433]">
          <Film className="w-3 h-3" />
          <span>{filteredVideos.length}</span>
        </span>
      </div>

      {/* Tag Filter */}
      <div
        {...containerProps}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-2.5 border-b border-[#ede4d8] cursor-grab active:cursor-grabbing select-none"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={(e) => handleItemClick(e, () => setActiveTag(tag))}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTag === tag
                ? 'bg-[#ed2433] text-white shadow'
                : 'bg-white text-[#571600] border border-[#e7dccb]'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <FlamboReels videos={filteredVideos} layout="grid" />
    </div>
  );
};

export default Videos;
