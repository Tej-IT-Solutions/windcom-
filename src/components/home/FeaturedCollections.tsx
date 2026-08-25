import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { ArrowRight, Layers } from 'lucide-react';

export const FeaturedCollections: React.FC = () => {
  const { setCurrentRoute } = useNavigation();

  const portfolioAreas = [
    {
      id: 'executive-corporate',
      title: 'Executive & Corporate',
      positioning:
        'Refined journals, planners and presentation tools designed for leadership environments, boardrooms and professional identity.',
      keywords: ['Executive Journals', 'Corporate Planners', 'Presentation Tools'],
      image:
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
      route: 'products',
    },
    {
      id: 'business-documentation',
      title: 'Business & Documentation',
      positioning:
        'Structured filing systems, binders and document solutions that support organised, reliable business operations.',
      keywords: ['Filing Systems', 'Binders & Archives', 'Document Organisation'],
      image:
        'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80',
      route: 'products',
    },
    {
      id: 'creative-art',
      title: 'Creative & Art',
      positioning:
        'Professional papers, sketch media and creative tools for artists, design studios and educational institutions.',
      keywords: ['Fine Art Papers', 'Sketch Media', 'Creative Tools'],
      image:
        'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
      route: 'products',
    },
    {
      id: 'professional-institutional',
      title: 'Professional & Institutional',
      positioning:
        'Registers, commercial records and everyday office essentials that meet the practical needs of institutions and organisations.',
      keywords: ['Commercial Registers', 'Office Records', 'Institutional Supply'],
      image:
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      route: 'products',
    },
  ];

  return (
    <section
      className="py-24 bg-white border-b border-stone-200"
      id="featured-collections"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-widest">
            <Layers className="w-4 h-4" />
            <span>Signature Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Four areas of expertise.
            <br />
            <span className="text-stone-500 font-bold">One business partner.</span>
          </h2>
          <p className="text-base text-stone-600 leading-relaxed max-w-2xl">
            Windcom brings together distinct product strengths across executive,
            business, creative and institutional requirements — giving professional
            buyers a focused, reliable portfolio through a single relationship.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="space-y-10 lg:space-y-16">
          {portfolioAreas.map((area, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={area.id}
                className={`
                  grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center
                  ${isReversed ? 'lg:direction-rtl' : ''}
                `}
              >
                {/* Image */}
                <div
                  className={`
                    lg:col-span-7 relative overflow-hidden rounded-2xl
                    border border-stone-200 group
                    ${isReversed ? 'lg:order-2' : 'lg:order-1'}
                  `}
                >
                  <div className="aspect-[16/10] sm:aspect-[16/9] bg-stone-100 overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    {/* Subtle overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`
                    lg:col-span-5 space-y-6
                    ${isReversed ? 'lg:order-1' : 'lg:order-2'}
                  `}
                >
                  {/* Number + Title */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-red-600 tracking-widest uppercase">
                      0{index + 1}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-snug">
                      {area.title}
                    </h3>
                  </div>

                  {/* Positioning */}
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                    {area.positioning}
                  </p>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {area.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="text-[11px] font-semibold text-stone-600 bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  {/* Subtle CTA */}
                  <div className="pt-2">
                    <button
                      onClick={() => setCurrentRoute(area.route)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-stone-900 hover:text-red-600 transition-colors group/btn"
                    >
                      <span>View Portfolio</span>
                      <ArrowRight className="w-4 h-4 text-red-500 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom link */}
        <div className="mt-20 pt-10 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-stone-500 max-w-md">
            Explore the full range of product domains and discover how Windcom
            supports corporate, institutional and channel requirements.
          </p>
          <button
            onClick={() => setCurrentRoute('products')}
            className="self-start sm:self-auto px-6 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors flex items-center gap-2"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight className="w-4 h-4 text-red-400" />
          </button>
        </div>
      </div>
    </section>
  );
};