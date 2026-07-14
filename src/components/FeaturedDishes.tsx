import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../i18n/LanguageContext';

interface Dish {
  name: string;
  description: string;
  price: string;
  image: string;
  isNew?: boolean;
}

const dishCategories: Record<string, Dish[]> = {
  STARTERS: [
    { name: 'KATEGNA', description: 'Toasted injera brushed with spiced berbere butter and served warm.', price: 'ETB 180', image: '/images/ethiopian-feast.jpg', isNew: true },
    { name: 'SAMBUSA', description: 'Crisp pastry filled with seasoned lentils or minced beef.', price: 'ETB 160', image: 'https://images.pexels.com/photos/35985960/pexels-photo-35985960.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700' },
    { name: 'AZIFA', description: 'Green lentils tossed with mustard, chili, onion, and fresh lemon.', price: 'ETB 190', image: '/images/ethiopian-feast.jpg' },
    { name: 'TIMATIM FITFIT', description: 'Fresh tomato, onion, green chili, and torn injera salad.', price: 'ETB 210', image: '/images/ethiopian-feast.jpg' },
  ],
  MAINS: [
    { name: 'DORO WOT', description: 'Slow-cooked chicken in deep berbere sauce with a boiled egg and injera.', price: 'ETB 620', image: '/images/doro-wot.jpg', isNew: true },
    { name: 'SIGA TIBS', description: 'Tender beef sauteed with rosemary, onion, tomato, and green chili.', price: 'ETB 680', image: '/images/tibs-kitfo.jpg' },
    { name: 'SPECIAL KITFO', description: 'Finely minced beef seasoned with mitmita and niter kibbeh, with ayib and gomen.', price: 'ETB 720', image: '/images/tibs-kitfo.jpg' },
    { name: 'SELO BEYAYNETU', description: 'A generous communal platter of signature meat and vegetable dishes.', price: 'ETB 1,450', image: '/images/ethiopian-feast.jpg' },
  ],
  SPECIAL: [
    { name: 'SHIRO WOT', description: 'Silky chickpea stew simmered with onion, garlic, and Ethiopian spices.', price: 'ETB 320', image: '/images/ethiopian-feast.jpg', isNew: true },
    { name: 'MISIR WOT', description: 'Red lentils slow-cooked in a rich berbere sauce.', price: 'ETB 300', image: '/images/ethiopian-feast.jpg' },
    { name: 'ATKILT WOT', description: 'Cabbage, carrot, and potato gently cooked with turmeric and aromatics.', price: 'ETB 280', image: '/images/ethiopian-feast.jpg' },
    { name: 'FASTING BEYAYNETU', description: 'A colorful selection of vegan stews and vegetables served on injera.', price: 'ETB 480', image: '/images/ethiopian-feast.jpg' },
  ],
  DESSERTS: [
    { name: 'TEJ', description: 'Traditional Ethiopian honey wine served in a berele.', price: 'ETB 260', image: '/images/ethiopian-drinks.jpg', isNew: true },
    { name: 'TELLA', description: 'House-served traditional Ethiopian grain beer.', price: 'ETB 180', image: '/images/ethiopian-drinks.jpg' },
    { name: 'COFFEE CEREMONY', description: 'Fresh-roasted Ethiopian coffee with three rounds and traditional accompaniments.', price: 'ETB 350', image: '/images/coffee-ceremony.jpg' },
    { name: 'LOCAL BEER & WINE', description: 'A curated selection of Ethiopian beers and wines.', price: 'ETB 170', image: '/images/ethiopian-drinks.jpg' },
  ],
};

export default function FeaturedDishes() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('STARTERS');
  const [animating, setAnimating] = useState(false);
  const tabs = [
    { key: 'STARTERS', label: t('category.starters') },
    { key: 'MAINS', label: t('category.mains') },
    { key: 'SPECIAL', label: t('category.special') },
    { key: 'DESSERTS', label: t('category.desserts') },
  ];

  const handleTabChange = (tab: string) => {
    if (tab === activeTab) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(tab);
      setTimeout(() => setAnimating(false), 50);
    }, 200);
  };

  const dishes = dishCategories[activeTab];

  return (
    <section className="bg-gray-900 py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-red-500 text-base md:text-lg font-light tracking-[0.3em] uppercase mb-3">
              {t('home.ourMenu')}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {t('home.menuTitle')}
            </h2>
            <div className="w-16 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
        </ScrollReveal>

        {/* Tab Navigation */}
        <ScrollReveal delay={100}>
          <div className="flex justify-center gap-2 md:gap-4 mb-12 md:mb-16 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`px-5 md:px-8 py-2.5 md:py-3 rounded-lg font-bold text-sm md:text-base transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'bg-gray-800 text-gray-400 hover:text-white border border-gray-700 hover:border-red-500'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Dishes Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10 transition-all duration-300 ${
            animating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {dishes.map((dish, index) => (
            <ScrollReveal key={dish.name} delay={index * 100}>
              <div className="bg-gray-800 hover:bg-gray-750 rounded-2xl overflow-hidden transition-all duration-300 group border border-gray-700 hover:border-red-500 hover:shadow-xl hover:shadow-red-500/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 md:p-6">
                  {/* Image Column */}
                  <div className="md:col-span-1 relative overflow-hidden rounded-xl">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-40 md:h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    {dish.isNew && (
                      <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse-glow">
                        {t('menu.new')}
                      </div>
                    )}
                  </div>

                  {/* Content Column */}
                  <div className="md:col-span-2 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">
                        {dish.name}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-sm leading-relaxed">
                        {dish.description}
                      </p>
                    </div>
                    <div className="flex justify-between items-end mt-4 pt-3 border-t border-gray-700/50">
                      <span className="text-red-500 font-bold text-xl md:text-2xl">{dish.price}</span>
                      <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 transform hover:scale-105 active:scale-95">
                        {t('menu.add')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
