export const RESTAURANT_INFO = {
  name: 'Flambo',
  fullName: 'Flambo Island Cuisine & Bar',
  tagline: 'Taste the Islands, Experience the Passion.',
  phone: '+1 941 404 3312',
  phoneHref: 'tel:+19414043312',
  smsHref: 'sms:+19414043312',
  email: 'info@flamborestaurant.com',
  emailHref: 'mailto:info@flamborestaurant.com',
  address: {
    street: '40 S Blvd of the Presidents',
    cityStateZip: 'Sarasota, FL 34236',
    full: '40 S Blvd of the Presidents, Sarasota, FL 34236',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=40+S+Blvd+of+the+Presidents+Sarasota+FL+34236',
  },
  openTable: {
    restaurantId: '1485277',
    reservationUrl:
      'https://www.opentable.com/r/flambo-restaurant-reservations-sarasota?restref=1485277&lang=en-US&ot_source=Restaurant%20website',
    availabilityBaseUrl:
      'https://www.opentable.com/booking/restref/availability',
  },
  ordering: {
    providerConfigured: false,
    statusMessage:
      'Online payment & ordering API integration is pending. You can build your order here and place it by calling us directly at +1 941 404 3312.',
  },
  social: {
    instagram: 'https://www.instagram.com/flambo_restaurant/',
    facebook: 'https://www.facebook.com/flamboislandcuisine',
    tiktok: 'https://www.tiktok.com/@flambo_restaurant',
    x: 'https://x.com/FlamboRestauran',
  },
  hours: [
    {
      label: 'Breakfast',
      days: 'Friday – Monday',
      time: '8:00 AM – 11:00 AM',
      period: 'morning',
    },
    {
      label: 'Lunch',
      days: 'Daily',
      time: '11:30 AM – 3:00 PM',
      period: 'day',
    },
    {
      label: 'Happy Hour',
      days: 'Daily',
      time: '4:00 PM – 6:00 PM',
      period: 'evening',
    },
    {
      label: 'Dinner',
      days: 'Daily',
      time: '4:00 PM – 9:30 PM',
      period: 'night',
    },
  ],
  experiences: [
    {
      id: 'cocktails',
      title: 'Crafted Cocktails',
      subtitle: 'Cocktails, Music & Island Vibes',
      image: '/images/cocktail-feature.png',
      route: '/menu?category=Beverages',
    },
    {
      id: 'events',
      title: 'Private Event Space',
      subtitle: 'Second-floor boutique celebration space',
      image: '/images/banner-2.jpg',
      route: '/events',
    },
    {
      id: 'food',
      title: 'Exceptional Food',
      subtitle: 'Vibrant Trinidad & Tobago cuisine',
      image: '/images/steak-dinner.png',
      route: '/menu',
    },
  ],
  story: {
    headline: 'Our Story & Passion',
    shortIntro:
      'Experience the vibrant flavors of Trinidad and Tobago, inspired by Caribbean, Indian, African, Chinese, Spanish, and Creole culinary traditions.',
    paragraphs: [
      'Flambo is more than a restaurant to us. It reflects where we come from, the culture we love, and a lifelong passion for bringing people together through food.',
      'Growing up in Trinidad and Tobago, we were surrounded by a beautiful blend of cultures, traditions, and flavors. African, Indian, Chinese, Spanish, and Creole influences shaped the island’s incredible cuisine and inspired the food we share today.',
      'The name Flambo comes from "flambeau", meaning torch. It represents light, warmth, passion, and celebration — values that have always meant something special.',
      'Alongside my son Kevin, we welcome you to experience something close to our hearts. Our hope is simple: to serve beautiful food, make everyone feel at home, and create memories that bring people back.',
    ],
    image: '/images/about-story.png',
  },
  privateEvents: {
    title: 'Private Dining & Events',
    description:
      'Host your next unforgettable event at Flambo! Our exclusive, private space on the second floor offers the perfect setting for weddings, graduations, family gatherings, and parties. With its chic boutique-style décor and spacious layout, it is designed to make your special occasion both elegant and memorable.',
    cateringNote:
      'Full-service Caribbean catering and customized island menus are available for private celebrations and off-site gatherings.',
    image: '/images/banner-2.jpg',
    upcomingEvent: {
      title: 'Hello, Summer! Boat Ride Party!',
      date: 'March, 2027',
      time: '5:00 PM – 9:00 PM',
      tagline: 'One Night. All White. All Flambo!',
      description:
        'Dress in white and join us for an unforgettable evening on the water! Enjoy great music, delicious Flambo cuisine, refreshing drinks, and good company as we cruise in style. Your ticket includes food and drinks, featuring a specially selected Flambo menu.',
      inquiryNote: 'Tickets and inquiries: Visit us at Flambo Restaurant or send an inquiry below.',
      image: '/images/boat-party.jpg',
    },
  },
  gallery: [
    {
      id: 'g1',
      src: '/images/coconut-shrimp.jpg',
      title: 'Coconut Shrimp',
      category: 'Appetizers',
    },
    {
      id: 'g2',
      src: '/images/orange-crush.jpg',
      title: 'Crafted Island Cocktails',
      category: 'Bar',
    },
    {
      id: 'g3',
      src: '/images/curry-mussels.jpg',
      title: 'Curry Mussels',
      category: 'Seafood',
    },
    {
      id: 'g4',
      src: '/images/caribbean-wings.jpg',
      title: 'Caribbean Wings',
      category: 'Appetizers',
    },
    {
      id: 'g5',
      src: '/images/paella.jpg',
      title: 'Spicy Seafood Paella',
      category: 'Entrees',
    },
    {
      id: 'g6',
      src: '/images/veggie-thali.jpg',
      title: 'Veggie Thali',
      category: 'Vegetarian',
    },
    {
      id: 'g7',
      src: '/images/lamb-chops.jpg',
      title: 'Tandoori Lamb Chops',
      category: 'Appetizers',
    },
    {
      id: 'g8',
      src: '/images/banner-2.jpg',
      title: 'Second Floor Private Event Space',
      category: 'Ambiance',
    },
    {
      id: 'g9',
      src: '/images/stew-chicken.jpg',
      title: 'Curry Chicken',
      category: 'Entrees',
    },
    {
      id: 'g10',
      src: '/images/pork-belly.jpg',
      title: 'Roast Pork Belly',
      category: 'Appetizers',
    },
    {
      id: 'g11',
      src: '/images/sex-on-boat.jpg',
      title: 'Sex on the Boat',
      category: 'Bar',
    },
    {
      id: 'g12',
      src: '/images/gallery-1.png',
      title: 'Flambo Dining Experience',
      category: 'Ambiance',
    },
  ],
};
