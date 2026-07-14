import { useState, useMemo } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { useLanguage } from '../i18n/LanguageContext';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  isNew?: boolean;
  category: string;
}

const menuItems: MenuItem[] = [
  { name: 'KATEGNA', description: 'Toasted injera brushed with spiced berbere butter.', price: 'ETB 180', image: '/images/ethiopian-feast.jpg', category: 'STARTERS', isNew: true },
  { name: 'LENTIL SAMBUSA', description: 'Crisp pastry filled with warmly seasoned lentils.', price: 'ETB 160', image: 'https://images.pexels.com/photos/35985960/pexels-photo-35985960.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700', category: 'STARTERS' },
  { name: 'AZIFA', description: 'Green lentils, mustard, onion, green chili, and lemon.', price: 'ETB 190', image: '/images/ethiopian-feast.jpg', category: 'STARTERS' },
  { name: 'TIMATIM FITFIT', description: 'Tomato, onion, chili, and torn injera with lemon dressing.', price: 'ETB 210', image: '/images/ethiopian-feast.jpg', category: 'STARTERS' },
  { name: 'AYIB BEGOMEN', description: 'Mild Ethiopian cottage cheese with seasoned collard greens.', price: 'ETB 240', image: '/images/tibs-kitfo.jpg', category: 'STARTERS' },
  { name: 'DORO WOT', description: 'Berbere chicken stew with boiled egg and fresh injera.', price: 'ETB 620', image: '/images/doro-wot.jpg', category: 'MAINS', isNew: true },
  { name: 'SIGA TIBS', description: 'Beef sauteed with rosemary, onion, tomato, and green chili.', price: 'ETB 680', image: '/images/tibs-kitfo.jpg', category: 'MAINS' },
  { name: 'SPECIAL KITFO', description: 'Seasoned minced beef with ayib, gomen, and kocho.', price: 'ETB 720', image: '/images/tibs-kitfo.jpg', category: 'MAINS' },
  { name: 'GORED GORED', description: 'Cubed prime beef seasoned with awaze and niter kibbeh.', price: 'ETB 760', image: '/images/tibs-kitfo.jpg', category: 'MAINS' },
  { name: 'SELO MEAT BEYAYNETU', description: 'A communal tasting platter of signature meat dishes.', price: 'ETB 1,450', image: '/images/ethiopian-feast.jpg', category: 'MAINS' },
  { name: 'SHIRO WOT', description: 'Silky chickpea stew with garlic, onion, and Ethiopian spices.', price: 'ETB 320', image: '/images/ethiopian-feast.jpg', category: 'SPECIAL', isNew: true },
  { name: 'MISIR WOT', description: 'Red lentils slow-cooked in a rich berbere sauce.', price: 'ETB 300', image: '/images/ethiopian-feast.jpg', category: 'SPECIAL' },
  { name: 'ATKILT WOT', description: 'Cabbage, carrots, and potato cooked with turmeric.', price: 'ETB 280', image: '/images/ethiopian-feast.jpg', category: 'SPECIAL' },
  { name: 'GOMEN', description: 'Collard greens gently cooked with onion, garlic, and chili.', price: 'ETB 280', image: '/images/ethiopian-feast.jpg', category: 'SPECIAL' },
  { name: 'FASTING BEYAYNETU', description: 'A colorful selection of vegan stews and vegetables on injera.', price: 'ETB 480', image: '/images/ethiopian-feast.jpg', category: 'SPECIAL' },
  { name: 'TEJ', description: 'Traditional Ethiopian honey wine served in a berele.', price: 'ETB 260', image: '/images/ethiopian-drinks.jpg', category: 'DESSERTS', isNew: true },
  { name: 'TELLA', description: 'Traditional Ethiopian grain beer with a gently smoky character.', price: 'ETB 180', image: '/images/ethiopian-drinks.jpg', category: 'DESSERTS' },
  { name: 'COFFEE CEREMONY', description: 'Fresh-roasted coffee, three rounds, popcorn, and incense.', price: 'ETB 350', image: '/images/coffee-ceremony.jpg', category: 'DESSERTS' },
  { name: 'ETHIOPIAN LOCAL BEER', description: 'A chilled selection of popular local labels.', price: 'ETB 170', image: '/images/ethiopian-drinks.jpg', category: 'DESSERTS' },
  { name: 'HOUSE WINE', description: 'Ethiopian red or white wine served by the glass.', price: 'ETB 280', image: '/images/ethiopian-drinks.jpg', category: 'DESSERTS' },
];

type SortOption = 'name' | 'price-low' | 'price-high';

export default function MenuPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('STARTERS');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const categories = [
    { key: 'STARTERS', label: t('category.starters') },
    { key: 'MAINS', label: t('category.mains') },
    { key: 'SPECIAL', label: t('category.special') },
    { key: 'DESSERTS', label: t('category.desserts') },
  ];

  const filteredAndSortedItems = useMemo(() => {
    let items = menuItems.filter(
      (item) =>
        item.category === activeCategory &&
        (searchQuery === '' || item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    switch (sortBy) {
      case 'name':
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-low':
        items.sort((a, b) => parseFloat(a.price.replace(/[^\d.]/g, '')) - parseFloat(b.price.replace(/[^\d.]/g, '')));
        break;
      case 'price-high':
        items.sort((a, b) => parseFloat(b.price.replace(/[^\d.]/g, '')) - parseFloat(a.price.replace(/[^\d.]/g, '')));
        break;
    }

    return items;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-gray-950 pt-16 md:pt-20 pb-12">
      {/* Hero Section */}
      <div className="relative bg-cover bg-center py-16 md:py-20 px-4" style={{
        backgroundImage: 'url(/images/ethiopian-feast.jpg)',
      }}>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="text-red-500 text-base md:text-lg font-light tracking-[0.3em] uppercase mb-3">{t('menu.browse')}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">{t('menu.title')}</h1>
          <div className="w-16 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder={t('menu.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 focus:border-red-500 text-white px-4 py-3 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-all text-sm"
            />
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 text-sm"
          >
            <option value="name">{t('menu.sortName')}</option>
            <option value="price-low">{t('menu.sortLow')}</option>
            <option value="price-high">{t('menu.sortHigh')}</option>
          </select>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-3 md:gap-4 mb-12 md:mb-16 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-bold text-sm md:text-base transition-all duration-200 ${
                activeCategory === cat.key
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'border-2 border-gray-700 text-gray-300 hover:border-red-500 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="space-y-5 md:space-y-6">
          {filteredAndSortedItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">{t('menu.noItems')}</p>
            </div>
          ) : (
            filteredAndSortedItems.map((item, index) => (
              <ScrollReveal key={item.name} delay={index * 80}>
                <div className="bg-gray-800 hover:bg-gray-750 border border-gray-700 hover:border-red-500 rounded-2xl p-5 md:p-6 transition-all duration-300 group shadow-lg shadow-black/10">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-start">
                    {/* Item Image */}
                    <div className="md:col-span-1 relative overflow-hidden rounded-xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-40 md:h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      {item.isNew && (
                        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          {t('menu.new')}
                        </div>
                      )}
                    </div>

                    {/* Item Details */}
                    <div className="md:col-span-2">
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Price & Action */}
                    <div className="md:col-span-1 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 md:gap-4">
                      <span className="text-red-500 font-bold text-2xl md:text-3xl">{item.price}</span>
                      <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-bold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95">
                        {t('menu.add')}
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
