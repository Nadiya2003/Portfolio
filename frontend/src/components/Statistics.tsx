'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function Statistics({ data }: { data?: any[] }) {
  const stats = data?.length ? data : [
    { value: '3', suffix: '+', label: 'Years Experience' },
    { value: '25', suffix: '+', label: 'Completed Projects' },
    { value: '100', suffix: '%', label: 'Happy Clients' },
    { value: '10', suffix: '+', label: 'Technologies' },
  ];

  return (
    <section id="statistics" className="relative border-y border-white/[0.06] bg-black/30 py-12 md:py-16">
      <div className="container mx-auto px-5 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={`${stat.label}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.08 }}
              className="relative px-4 py-6 text-center md:px-8 lg:text-left lg:border-l lg:border-white/[0.07] first:border-l-0"
            >
              <div className="font-display text-4xl font-bold tracking-tight text-[#e10600] md:text-5xl">
                {stat.value}{stat.suffix}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#777777] md:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
