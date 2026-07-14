import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../i18n/LanguageContext';

const galleryImages = [
  { src: '/images/selo-interior.jpg', alt: 'Traditional Selo Adama interior' },
  { src: '/images/ethiopian-feast.jpg', alt: 'Ethiopian communal feast' },
  { src: '/images/coffee-ceremony.jpg', alt: 'Coffee ceremony' },
  { src: '/images/cultural-dance.jpg', alt: 'Cultural dance performance' },
  { src: '/images/doro-wot.jpg', alt: 'Doro wot with injera' },
  { src: '/images/tibs-kitfo.jpg', alt: 'Tibs and kitfo' },
  { src: '/images/ethiopian-drinks.jpg', alt: 'Tej and traditional drinks' },
  { src: 'https://images.pexels.com/photos/29681893/pexels-photo-29681893.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200', alt: 'Traditional woven basket artistry' },
];

export default function GallerySection() {
  const { t } = useLanguage();
  return (
    <section className="bg-gray-950 py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-red-500 text-base md:text-lg font-light tracking-[0.3em] uppercase mb-3">
              {t('home.gallery')}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {t('home.galleryTitle')}
            </h2>
            <div className="w-16 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
        </ScrollReveal>

        {/* Gallery Grid - Masonry-like */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
          {galleryImages.map((img, index) => (
            <ScrollReveal key={img.alt} delay={index * 80}>
              <div
                className={`relative overflow-hidden rounded-xl border-2 border-gray-800 group shadow-lg shadow-black/20 ${
                  index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                } ${index % 7 === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className={`relative overflow-hidden ${index % 5 === 0 ? 'h-64 md:h-80' : index % 3 === 0 ? 'h-48 md:h-96' : 'h-48 md:h-56'}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                    loading="lazy"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-medium">{img.alt}</p>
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
