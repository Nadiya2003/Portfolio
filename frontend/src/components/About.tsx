'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';

export function About({ data }: { data?: any }) {
  const education: any[] = [];
  const experiences = data?.experience?.length ? data.experience : [
    { title: 'Creative Designer & Web Developer', company: 'Freelance', startDate: '2024', endDate: 'Present', current: true, description: 'Creating logos, flyers, banners, social media creatives and branding materials while developing modern responsive websites and digital solutions.' },
    { title: 'Media Director', company: 'Industrial Management Science Students Association (IMSSA)', startDate: '2025', endDate: 'Present', current: true, description: 'Leading digital media strategies, creative campaigns, graphic design and promotional content.' },
    { title: 'Media Coordinator', company: 'hackX Jr', startDate: '2025', endDate: '2026', description: 'Planning and executing digital marketing campaigns and creating event and social media content.' },
    { title: 'Digital Media Co-Director', company: 'Rotaract Club of University of Kelaniya', startDate: '2025', endDate: '2026', description: 'Directing digital branding and online communication strategies for club projects and campaigns.' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left: Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-5 relative"
          >
            <GlassCard className="p-2 relative z-10" glowColor="purple" hoverEffect>
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] md:aspect-[4/5] bg-dark-800 max-h-[50vh] md:max-h-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {data?.profileImage ? (
                  <img
                    src={data.profileImage}
                    alt="Portrait"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/20">No Image</div>
                )}
              </div>
            </GlassCard>

            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-neon-cyan/30 rounded-full blur-[2px] -z-10" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-neon-purple/20 rounded-full blur-[60px] -z-10" />

            {/* Education Timeline */}
            {education.length > 0 && (
              <div className="mt-16 md:mt-24 relative z-10">
                <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-neon-cyan"></span>
                  Education
                </h3>
                <div className="relative border-l border-white/10 ml-3 md:ml-0 space-y-8">
                  {education.map((item: any, index: number) => (
                    <motion.div
                      key={`edu-${index}`}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-8 md:pl-10"
                    >
                      {/* Timeline Dot */}
                      <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-neon-cyan shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

                      <GlassCard className="p-6" hoverEffect glowColor="cyan">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-neon-cyan text-xs font-bold tracking-wider mb-3">
                          {item.startDate} - {item.endDate}
                        </span>
                        <h4 className="text-xl font-display font-bold text-white mb-1">
                          {item.degree}
                        </h4>
                        <h5 className="text-white/50 text-sm mb-3">{item.institution}</h5>
                        <p className="text-white/70 text-sm leading-relaxed text-justify">
                          {item.description}
                        </p>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Content & Timeline */}
          <div className="lg:col-span-7">
            <SectionHeading
              title="About Me"
              subtitle={data?.subHeading || "The Journey"}
              align="left"
              color="purple"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-invert prose-lg max-w-none mb-12"
            >
              <p className="text-white/70 leading-relaxed text-base md:text-lg text-justify">
                {data?.description || "I am a passionate creative professional specializing in Web Development, Graphic Design, UI/UX Design, Branding, and Digital Media. With a strong blend of technical expertise and creative thinking, I create visually compelling and functional digital solutions that help businesses and individuals build a strong online presence. My expertise spans website development, user experience design, branding, logo creation, marketing materials, video editing, and digital content creation. I focus on delivering high-quality work that combines aesthetics with usability."}
              </p>
            </motion.div>

            {/* Experience Timeline */}
            <div className="mb-12">
              <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-neon-purple"></span>
                Experience
              </h3>
              <div className="relative border-l border-white/10 ml-3 md:ml-0 space-y-8">
                {experiences.map((item: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-8 md:pl-10"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-neon-purple shadow-[0_0_10px_rgba(168,85,247,0.8)]" />

                    <GlassCard className="p-6" hoverEffect glowColor="purple">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-neon-purple text-xs font-bold tracking-wider mb-3">
                        {item.startDate} - {item.current ? "Present" : item.endDate}
                      </span>
                      <h4 className="text-xl font-display font-bold text-white mb-1">
                        {item.title}
                      </h4>
                      <h5 className="text-white/50 text-sm mb-3">{item.company}</h5>
                      <p className="text-white/70 text-sm leading-relaxed text-justify">
                        {item.description}
                      </p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
