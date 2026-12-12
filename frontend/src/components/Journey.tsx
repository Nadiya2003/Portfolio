'use client';

import React from 'react';
import { motion } from 'framer-motion';

const education = [
  { startDate: '2023', endDate: '2027', degree: 'Bachelor of Science (B.Sc.) in Management & Information Technology', institution: 'University of Kelaniya' },
  { startDate: '2023', endDate: '2024', degree: 'Diploma in Bachelor of Information Technology (BIT)', institution: 'University of Colombo School of Computing' },
  { startDate: '2020', endDate: '2022', degree: 'G.C.E. Advanced Level - Mathematics Stream', institution: 'Galahitiyawa Central College' },
];

export function Journey({ data }: { data?: any }) {
  const items = data?.education?.length ? data.education : education;

  return (
    <section id="journey" className="relative py-24 md:py-32">
      <div className="container mx-auto px-5 md:px-12">
        <div className="mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#e10600]">My Journey</p>
          <h2 className="font-display text-4xl font-bold text-[#f5f5f5] md:text-6xl">Education</h2>
        </div>
        <div className="relative ml-3 border-l border-[#292929] md:ml-5">
          {items.map((item: any, index: number) => (
            <motion.article
              key={`${item.degree}-${index}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-8 pl-8 md:mb-10 md:pl-12"
            >
              <div className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-[#e10600] shadow-[0_0_16px_rgba(225,6,0,0.8)]" />
              <div className="rounded-2xl border border-[#292929] bg-[#101010]/80 p-6 backdrop-blur-md md:p-8">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff2525]">
                  {item.startDate} - {item.endDate}
                </span>
                <h3 className="mt-3 max-w-3xl font-display text-xl font-bold text-[#f5f5f5] md:text-2xl">{item.degree}</h3>
                <p className="mt-2 text-sm text-[#b5b5b5] md:text-base">{item.institution}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
