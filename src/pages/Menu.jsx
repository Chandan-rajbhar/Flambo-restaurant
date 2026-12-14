import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import CategoryTabs from '../components/CategoryTabs';
import FoodCard from '../components/FoodCard';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  getItemsByCategory,
} from '../data/menuData';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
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

        {displayedItems.length === 0 ? (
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
