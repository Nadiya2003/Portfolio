'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

const FALLBACK_PROJECTS = [
  { _id: 'business-profile', title: 'Business Profile Design', category: 'Graphic Design', thumbnail: 'https://res.cloudinary.com/der34mvxs/image/upload/v1782629916/portfolio/graphic/1782629913678-688405-Screenshot_2026-06-28_122629.png' },
  { _id: 'social-media', title: 'Social Media Designs', category: 'Graphic Design', thumbnail: 'https://res.cloudinary.com/der34mvxs/image/upload/v1782629360/portfolio/graphic/1782629357733-166103-Class_inform.png' },
  { _id: 'f1-screening', title: 'F1 Live Screening', category: 'Graphic Design', thumbnail: 'https://res.cloudinary.com/der34mvxs/image/upload/v1782195888/portfolio/graphic/1782195882259-577566-F1_flyer_01_1.png' },
  { _id: 'makers-ceylon', title: 'Makers Ceylon - Corporate Website Design & Development', category: 'Web Development', thumbnail: 'https://res.cloudinary.com/der34mvxs/image/upload/v1783061663/portfolio/web/1783061635395-483471-Screenshot_2026-07-03_122048.png' },
  { _id: 'real-estate', title: 'Real Estate Website Design & Development', category: 'Web Development', thumbnail: 'https://res.cloudinary.com/der34mvxs/image/upload/v1782631664/portfolio/web/1782631662271-352898-Screenshot_2026-06-28_125327.png' },
];

export function Portfolio({ projects }: { projects?: any[] }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState<any | null>(null);

  const items = useMemo(() => {
    const source = projects?.length ? projects : FALLBACK_PROJECTS;
    const unique = new Map<string, any>();
    source.forEach((project) => {
      const title = (project.title || '').trim();
      const category = project.category || project._sectionType || 'Graphic Design';
      if (!title) return;
      if (project.status === 'archived') return;
      const normalizedCategory =
        category === 'Projects' || category === 'UI/UX Design' || category === 'Video Editing' || category === 'Pencil Arts'
          ? 'Graphic Design'
          : category;
      if (normalizedCategory !== 'Graphic Design' && normalizedCategory !== 'Web Development') return;
      unique.set(`${title.toLowerCase()}-${normalizedCategory}`, { ...project, title, category: normalizedCategory });
    });
    return Array.from(unique.values());
  }, [projects]);

  const filtered = activeFilter === 'All' ? items : items.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="container mx-auto px-5 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#e10600]">Portfolio</p>
            <h2 className="font-display text-4xl font-bold text-[#f5f5f5] md:text-6xl">Selected Works</h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Portfolio filters">
            {['All', 'Graphic Design', 'Web Development'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-2.5 text-sm transition-all ${
                  activeFilter === filter
                    ? 'border-[#e10600] bg-[#e10600] text-white'
                    : 'border-[#292929] bg-[#101010] text-[#b5b5b5] hover:border-[#690909] hover:text-white'
                }`}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {filtered.map((project, index) => (
            <motion.article
              layout
              key={`${project.title}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className={`group cursor-pointer overflow-hidden rounded-2xl border border-[#292929] bg-[#101010] transition-colors hover:border-[#690909] ${
                filtered.length === 5 && index < 2 ? 'lg:col-span-6' : 'lg:col-span-4'
              }`}
              onClick={() => setSelected(project)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#080808]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.thumbnail || project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70" />
                <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#ff2525]">
                  {project.category} <ExternalLink size={13} />
                </span>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-display text-lg font-bold text-[#f5f5f5] md:text-xl">{project.title}</h3>
                <button className="mt-4 text-sm text-[#b5b5b5] transition-colors group-hover:text-white">
                  View Details
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#292929] bg-[#101010]"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/70 text-white"
                aria-label="Close project preview"
              >
                <X size={18} />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.thumbnail || selected.image} alt={selected.title} className="max-h-[70vh] w-full object-contain" />
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#e10600]">{selected.category}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{selected.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
