import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Eye, MapPin, X } from 'lucide-react';
import { INSTALLATION_GALLERY, PROJECTS_SHOWCASE, SOLAR_PRODUCTS } from '../../data/solarData';
import { SectionHeader } from '../MotionPrimitives';

export function ProjectsAndProductsSection({ onEnquireProduct, onEnquireProject }) {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeProductIndex, setActiveProductIndex] = useState(0);

  // Combined gallery for smooth Prev/Next navigation inside Lightbox
  const allPhotos = [
    ...PROJECTS_SHOWCASE.map((p) => ({
      id: p.id,
      title: p.title,
      caption: p.summary,
      image: p.image,
      location: p.location,
      category: p.category,
    })),
    ...INSTALLATION_GALLERY.map((g) => ({
      id: g.id,
      title: g.title,
      caption: g.caption,
      image: g.image,
      location: 'Nagpur',
      category: 'Rooftop Installation',
    })),
  ];

  const currentProduct = SOLAR_PRODUCTS[activeProductIndex];
  const activePhoto = lightboxIndex !== null ? allPhotos[lightboxIndex] : null;

  const prevPhoto = () =>
    setLightboxIndex((i) => (i === 0 ? allPhotos.length - 1 : i - 1));
  const nextPhoto = () =>
    setLightboxIndex((i) => (i === allPhotos.length - 1 ? 0 : i + 1));

  return (
    <>
      {/* Real Rooftop Installations Section */}
      <section
        id="projects"
        className="relative py-20 lg:py-24 bg-[#d8dfd9] dark:bg-[#0b1015] solar-glow-light dark:solar-glow-dark overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Real Site Work"
            title="Rooftop Solar"
            highlight="Installations"
            subtitle="Actual rooftop solar installations executed by Sun Dawn Power Solutions—featuring elevated galvanized structures, tin-shed mounts, and clean terrace arrays."
          />

          {/* Top Featured 3-Column Row (First 3 Real Images) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS_SHOWCASE.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24, delay: idx * 0.04 }}
                onClick={() => setLightboxIndex(idx)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 hover:bg-[#cfe3d4] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82] shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1015]/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-[#0b1015]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#f4f6f4] text-[#141f18] font-semibold text-xs shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      View Full Photo
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="text-[11px] text-[#86e3b7] font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {project.location} • {project.category}
                    </p>
                    <h3 className="font-display text-lg font-bold mt-0.5">{project.title}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#435248] dark:text-[#9aa7b4] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Toggle for Remaining On-Site Installation Photos */}
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllPhotos((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/15 text-[#141f18] dark:text-[#e2a84b] hover:bg-[#cfe3d4] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82] transition-all cursor-pointer"
            >
              <span>
                {showAllPhotos
                  ? 'Show Fewer Photos'
                  : `View All ${PROJECTS_SHOWCASE.length + INSTALLATION_GALLERY.length} Installations`}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showAllPhotos ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          <AnimatePresence>
            {showAllPhotos && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-10 pt-8 border-t border-[#b6c4b9] dark:border-white/10">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#141f18] dark:text-white">
                      More On-Site Installation Photos
                    </h3>
                    <span className="text-xs font-medium text-[#435248] dark:text-[#9aa7b4]">
                      Click any photo to enlarge
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
                    {INSTALLATION_GALLERY.map((item, idx) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25, delay: idx * 0.02 }}
                        onClick={() => setLightboxIndex(PROJECTS_SHOWCASE.length + idx)}
                        className="group relative rounded-2xl overflow-hidden bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 hover:border-[#2e7d5b] dark:hover:border-[#4caf82] text-left cursor-pointer shadow-sm"
                      >
                        <div className="relative h-44 sm:h-52 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1015]/80 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-3 right-3 text-white">
                            <p className="font-display font-bold text-xs sm:text-sm leading-snug">
                              {item.title}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Minimal Tabbed Products & Technology Explorer */}
      <section
        id="products"
        className="relative py-20 lg:py-24 bg-[#cdd7cf] dark:bg-[#101720] overflow-hidden transition-colors"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            badge="Technology & Hardware"
            title="Solar Products &"
            highlight="Equipment"
            subtitle="Switch tabs below to inspect specifications across every core component we install."
          />

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {SOLAR_PRODUCTS.map((prod, idx) => {
              const active = idx === activeProductIndex;
              return (
                <button
                  key={prod.id}
                  onClick={() => setActiveProductIndex(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] border-transparent'
                      : 'bg-[#e9eeea] dark:bg-[#151e28] text-[#435248] dark:text-[#9aa7b4] border-[#b6c4b9] dark:border-white/10 hover:bg-[#cfe3d4] hover:border-[#2e7d5b]'
                  }`}
                >
                  {prod.title.split('(')[0].trim()}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="grid lg:grid-cols-12 gap-6 items-center p-5 sm:p-8 rounded-3xl bg-[#e9eeea] dark:bg-[#151e28] border border-[#b6c4b9] dark:border-white/10 hover:bg-[#dce9df] hover:border-[#2e7d5b] dark:hover:bg-[#13261e] dark:hover:border-[#4caf82] shadow-sm transition-colors"
            >
              <div className="lg:col-span-5 h-60 sm:h-72 rounded-2xl overflow-hidden">
                <img
                  src={currentProduct.image}
                  alt={currentProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1c4d38] dark:text-[#e2a84b]">
                    {currentProduct.tag}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141f18] dark:text-[#eef2f5] mt-1">
                    {currentProduct.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#435248] dark:text-[#9aa7b4] leading-relaxed">
                    {currentProduct.description}
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-[#c7d1c8] dark:border-white/10">
                  {currentProduct.specs.map((sp) => (
                    <div key={sp.label} className="p-3 rounded-xl bg-[#d8dfd9] dark:bg-[#0b1015]/60">
                      <p className="text-[11px] text-[#435248] dark:text-[#8e9ba8]">{sp.label}</p>
                      <p className="text-xs sm:text-sm font-bold text-[#141f18] dark:text-white mt-0.5">
                        {sp.value}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onEnquireProduct(currentProduct.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <span>Request Specifications &amp; Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal for Real Installation Photos */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-[#f4f6f4] dark:bg-[#151e28] border border-[#c7d1c8] dark:border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#d6ded7] dark:border-white/10">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1c4d38] dark:text-[#e2a84b]">
                    {activePhoto.category} • {activePhoto.location}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#141f18] dark:text-white">
                    {activePhoto.title}
                  </h3>
                </div>
                <button
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close installation photo"
                  className="w-9 h-9 rounded-full bg-[#dde4de] dark:bg-white/10 flex items-center justify-center text-[#141f18] dark:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-black h-[320px] sm:h-[440px]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={prevPhoto}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextPhoto}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#435248] dark:text-[#b4c0cc]">
                  {activePhoto.caption}
                </p>
                {onEnquireProject && (
                  <button
                    onClick={() => {
                      const p = activePhoto;
                      setLightboxIndex(null);
                      onEnquireProject(p);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1c4d38] dark:bg-[#e2a84b] text-white dark:text-[#0b1015] cursor-pointer"
                  >
                    <span>Request Similar Setup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
