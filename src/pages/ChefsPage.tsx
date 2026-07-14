import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { useLanguage } from '../i18n/LanguageContext';

interface Chef {
  id: number;
  name: string;
  title: string;
  experience: string;
  bio: string;
  fullBio: string;
  image: string;
  specialty: string;
  awards: string[];
  social: { platform: string; handle: string }[];
}

const chefs: Chef[] = [
  {
    id: 1,
    name: 'Alemayehu Bekele',
    title: 'Executive Cultural Chef',
    experience: '25+ years',
    bio: 'A lifelong guardian of Ethiopian recipes, spice traditions, and communal dining.',
    fullBio: 'Chef Alemayehu leads the Selo Adama kitchen with deep respect for recipes passed through generations. His doro wot, tibs, and signature spice blends celebrate regional Ethiopian flavors while keeping the warmth of home cooking at the center of every plate.',
    image: '/images/chef-alemayehu.jpg',
    specialty: 'Doro Wot & Tibs',
    awards: ['Selo Culinary Leader', 'Ethiopian Heritage Cuisine Recognition', 'Guest Choice Chef'],
    social: [
      { platform: 'Instagram', handle: '@chef.alemayehu' },
      { platform: 'Twitter', handle: '@seloalemayehu' },
    ],
  },
  {
    id: 2,
    name: 'Eden Tesfaye',
    title: 'Traditional Cuisine Chef',
    experience: '15+ years',
    bio: 'A specialist in beautiful beyaynetu platters, fasting dishes, and house-made spice blends.',
    fullBio: 'Chef Eden is known for transforming vegetables, pulses, and Ethiopian spices into vibrant fasting platters. Her cooking honors the diversity of Ethiopia and proves that generous plant-based food can be the centerpiece of the mesob.',
    image: '/images/chef-eden.jpg',
    specialty: 'Fasting Beyaynetu',
    awards: ['Traditional Cuisine Recognition', 'Selo Guest Favorite', 'Plant-Based Menu Award'],
    social: [
      { platform: 'Instagram', handle: '@chef.edentesfaye' },
      { platform: 'Twitter', handle: '@eden.selo' },
    ],
  },
  {
    id: 3,
    name: 'Dawit Kebede',
    title: 'Kitfo & Tibs Specialist',
    experience: '12+ years',
    bio: 'A skilled specialist in kitfo, gored gored, sizzling tibs, and traditional butter seasoning.',
    fullBio: 'Chef Dawit brings precision and energy to Selo Adama. He selects each cut carefully and balances mitmita, awaze, rosemary, and niter kibbeh to create bold dishes designed for sharing.',
    image: '/images/chef-alemayehu.jpg',
    specialty: 'Kitfo, Tibs & Gored Gored',
    awards: ['Selo Spice Craft Recognition', 'Guest Choice Kitfo'],
    social: [
      { platform: 'Instagram', handle: '@chef.dawit' },
      { platform: 'Twitter', handle: '@dawit.selo' },
    ],
  },
  {
    id: 4,
    name: 'Hana Girma',
    title: 'Traditional Beverage Curator',
    experience: '10+ years',
    bio: 'Curator of tej, tella, local beer, Ethiopian wine, and thoughtful food pairings.',
    fullBio: 'Hana guides guests through Ethiopia\'s traditional and contemporary drinks. Her bar program pairs honey wine, local beer, and Ethiopian wines with the flavors and spices of the Selo kitchen.',
    image: '/images/ethiopian-drinks.jpg',
    specialty: 'Tej, Tella & Local Wine',
    awards: ['Cultural Beverage Service Award', 'Guest Choice Recognition'],
    social: [
      { platform: 'Instagram', handle: '@hana.traditionalbar' },
      { platform: 'Twitter', handle: '@hana.selo' },
    ],
  },
  {
    id: 5,
    name: 'Biruk Tadesse',
    title: 'Cultural Program Director',
    experience: '18+ years',
    bio: 'Director of live music, cultural dance, holiday events, and the Selo Adama stage.',
    fullBio: 'Biruk brings together musicians, dancers, storytellers, and guests. His programs celebrate the many regions and rhythms of Ethiopia while creating memorable evenings for Adama.',
    image: '/images/cultural-dance.jpg',
    specialty: 'Live Music & Cultural Dance',
    awards: ['Cultural Program Recognition', 'Adama Arts Partner'],
    social: [
      { platform: 'Instagram', handle: '@biruk.culture' },
      { platform: 'Twitter', handle: '@biruk.selo' },
    ],
  },
  {
    id: 6,
    name: 'Mekdes Girma',
    title: 'Coffee Ceremony Host',
    experience: '8+ years',
    bio: 'A gracious host sharing the aroma, rhythm, and meaning of Ethiopia\'s coffee tradition.',
    fullBio: 'Mekdes welcomes guests to the coffee ceremony with care and storytelling. From roasting the beans to serving abol, tona, and baraka, she turns every ceremony into a warm cultural encounter.',
    image: '/images/coffee-ceremony.jpg',
    specialty: 'Traditional Coffee Ceremony',
    awards: ['Hospitality Recognition', 'Cultural Ceremony Ambassador'],
    social: [
      { platform: 'Instagram', handle: '@mekdes.coffee' },
      { platform: 'Twitter', handle: '@mekdes.selo' },
    ],
  },
];

export default function ChefsPage() {
  const { t } = useLanguage();
  const [selectedChef, setSelectedChef] = useState<Chef | null>(null);

  return (
    <div className="min-h-screen bg-gray-950 pt-16 md:pt-20 pb-12">
      {/* Hero Section */}
      <div className="relative bg-cover bg-center py-16 md:py-20 px-4" style={{
        backgroundImage: 'url(/images/coffee-ceremony.jpg)',
      }}>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="text-red-500 text-base md:text-lg font-light tracking-[0.3em] uppercase mb-3">{t('chefs.kicker')}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">{t('chefs.title')}</h1>
          <div className="w-16 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
        </div>
      </div>

      {/* Chefs Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {chefs.map((chef, index) => (
            <ScrollReveal key={chef.id} delay={index * 100}>
              <div
                className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden hover:border-red-500 transition-all duration-300 group cursor-pointer shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-red-500/5"
                onClick={() => setSelectedChef(chef)}
              >
                {/* Chef Photo */}
                <div className="relative overflow-hidden h-64 md:h-72">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-red-500 transition-colors">
                      {chef.name}
                    </h3>
                    <p className="text-red-500 text-sm font-semibold">{chef.title}</p>
                  </div>
                </div>

                {/* Chef Info */}
                <div className="p-5 md:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-gray-500 text-xs uppercase tracking-wider">{t('home.experience')}:</span>
                    <span className="text-white text-sm font-semibold">{chef.experience}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {chef.bio}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs uppercase tracking-wider">{t('home.specialty')}: {chef.specialty}</span>
                    <span className="text-red-500 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      {t('chefs.view')} →
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedChef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedChef(null)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/50 animate-fadeInScale"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setSelectedChef(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="h-64 md:h-80 overflow-hidden rounded-t-2xl">
                <img
                  src={selectedChef.image}
                  alt={selectedChef.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{selectedChef.name}</h2>
                <p className="text-red-500 font-semibold text-base md:text-lg mb-1">{selectedChef.title}</p>
                <p className="text-gray-500 text-sm mb-4">{selectedChef.experience} {t('home.experience')} | {t('home.specialty')}: {selectedChef.specialty}</p>

                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                  {selectedChef.fullBio}
                </p>

                {/* Awards */}
                <div className="mb-6">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">{t('chefs.awards')}</h4>
                  <div className="space-y-2">
                    {selectedChef.awards.map((award) => (
                      <div key={award} className="flex items-center gap-2 text-gray-400 text-sm">
                        <svg className="w-4 h-4 text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {award}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social */}
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">{t('chefs.follow')}</h4>
                  <div className="flex gap-3">
                    {selectedChef.social.map((s) => (
                      <a
                        key={s.platform}
                        href="#"
                        className="text-gray-400 hover:text-red-500 text-sm transition-colors bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700"
                      >
                        {s.handle}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
