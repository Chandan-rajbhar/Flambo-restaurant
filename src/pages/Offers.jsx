import React from 'react';
import { useNavigate } from 'react-router-dom';
import OfferCard from '../components/OfferCard';
import { OFFERS_DATA } from '../data/offersData';
import { MENU_ITEMS } from '../data/menuData';
import { useCart } from '../hooks/useCart';

const Offers = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { featuredPromo, dailySpecials } = OFFERS_DATA;

  const handleAddSpecial = (special) => {
    const menuMatch = MENU_ITEMS.find((m) => m.id === special.menuItemId);
    if (menuMatch) {
      addItem(menuMatch, 1);
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-6">
      <div className="px-4 pt-3">
        <h1 className="font-display text-lg text-[#571600]">Special Offers</h1>
      </div>

      <div className="px-4 pt-3 space-y-5">
        <OfferCard
          offer={featuredPromo}
          actionLabel="Explore Menu"
          onAction={() => navigate('/menu')}
        />

        <div>
          <h2 className="font-display text-lg text-[#571600] mb-3">
            Our Daily Offers &amp; Specials
          </h2>
          <div className="space-y-3.5">
            {dailySpecials.map((special) => (
              <OfferCard
                key={special.id}
                offer={special}
                actionLabel="View Dish"
                onAction={() => navigate(`/food/${special.menuItemId}`)}
                onAddToOrder={() => handleAddSpecial(special)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;
