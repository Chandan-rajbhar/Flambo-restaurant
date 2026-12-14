import React, { useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, X, Clock, Phone } from 'lucide-react';
import CategoryTabs from '../components/CategoryTabs';
import FoodCard from '../components/FoodCard';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  getItemsByCategory,
} from '../data/menuData';
import { RESTAURANT_INFO } from '../data/restaurantData';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const paramCat = searchParams.get('category');
  const activeCategory = MENU_CATEGORIES.includes(paramCat)
    ? paramCat
    : 'Appetizers';
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const handleSelectCategory = (cat) => {
    setSearchParams({ category: cat });
  };

  const displayedItems = useMemo(() => {
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }
    return getItemsByCategory(activeCategory);
  }, [activeCategory, query]);

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="flex items-center justify-between px-4 pt-3 pb-2 bg-[#faf6f0]">
        <h1 className="font-display text-lg text-[#571600]">Flambo Menu</h1>
        <button
          type="button"
          onClick={() => {
            setShowSearch((prev) => !prev);
            setQuery('');
          }}
          aria-label="Search menu"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-white hover:bg-[#f2e9dc] border border-[#e7dccb]"
        >
          {showSearch ? (
            <X className="w-4 h-4 text-[#2b1810]" />
          ) : (
            <Search className="w-4 h-4 text-[#571600]" />
          )}
        </button>
      </div>

      {showSearch && (
        <div className="px-4 py-2.5 bg-white border-b border-[#ede4d8]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8c7a6e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes, shrimp, curry, cocktails..."
              autoFocus
              className="w-full rounded-full bg-[#faf6f0] border border-[#e7dccb] pl-10 pr-4 py-2 text-xs text-[#2b1810] placeholder:text-[#9c8a7e] focus:outline-none focus:border-[#ed2433]"
            />
          </div>
        </div>
      )}

      {!query.trim() && (
        <CategoryTabs
          categories={MENU_CATEGORIES}
          activeCategory={activeCategory}
          onSelect={handleSelectCategory}
        />
      )}

      <div className="px-4 pt-4 space-y-3 flex-1">
        {query.trim() && (
          <p className="text-xs text-[#6e5a4f]">
            Showing {displayedItems.length} result
            {displayedItems.length === 1 ? '' : 's'} for &ldquo;{query}&rdquo;
          </p>
        )}

        {!query.trim() && activeCategory === 'Breakfast' ? (
          <div className="rounded-2xl bg-white border border-[#ede4d8] p-5 text-center space-y-3 mt-2 shadow-sm">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#ed2433]/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#ed2433]" />
            </div>
            <h2 className="font-display text-lg text-[#571600]">
              Island Breakfast Service
            </h2>
            <p className="text-xs text-[#6e5a4f] leading-relaxed">
              Join us for Breakfast Friday – Monday from 8:00 AM – 11:00 AM.
              In-restaurant breakfast selections are served fresh daily during
              breakfast hours.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => navigate('/reservations')}
                className="w-full rounded-full bg-[#ed2433] py-2.5 text-xs font-bold text-white shadow"
              >
                Reserve Breakfast Table
              </button>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 w-full rounded-full bg-[#faf6f0] border border-[#e7dccb] py-2.5 text-xs font-semibold text-[#571600]"
              >
                <Phone className="w-3.5 h-3.5 text-[#ed2433]" />
                <span>Call for Today&apos;s Breakfast Specials</span>
              </a>
            </div>
          </div>
        ) : displayedItems.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-[#6e5a4f]">
              No dishes matched your search.
            </p>
          </div>
        ) : (
          displayedItems.map((item) => (
            <FoodCard key={`${activeCategory}-${item.id}`} item={item} />
          ))
        )}
      </div>
    </div>
  );
};

export default Menu;
