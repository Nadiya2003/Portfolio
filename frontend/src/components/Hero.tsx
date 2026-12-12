'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { MagneticButton } from './ui/MagneticButton';
import { AtmosphericScene } from './AtmosphericScene';

export function Hero({ data }: { data?: any }) {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const hasImage = Boolean(data?.heroImage);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-20 pb-12 overflow-hidden"
    >
      <AtmosphericScene />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(225,6,0,0.12),transparent_25%),linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.82)_48%,rgba(5,5,5,0.18)_100%)]" />

      <div className="container mx-auto px-5 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">
          <div className={`w-full max-w-4xl ${hasImage ? 'lg:w-3/5' : 'w-full'}`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#292929] bg-[#101010]/70 backdrop-blur-md mb-5 md:mb-8">
                <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#ff2525] animate-pulse shadow-[0_0_10px_rgba(255,37,37,0.8)]" />
                <span className="text-xs md:text-sm font-medium text-white/80">
                  Available for new projects
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight mb-4 md:mb-6"
            >
              HELLO <br />
              <span className="text-[#f5f5f5]">I&apos;M </span>
              <span className="text-[#e10600]">NADEESHA</span>
              <br />
              <span className="block mt-3 text-base font-medium uppercase tracking-[0.22em] text-[#b5b5b5] sm:text-xl md:text-2xl">
                Graphic Designer &amp; Developer
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-xl text-white/60 max-w-2xl mb-8 md:mb-10 leading-relaxed text-justify"
            >
              {data?.bio || "I design and develop modern digital experiences that combine creativity, functionality, and user-centered design. From branding and graphic design to full-stack web development and UI/UX solutions, I transform ideas into impactful digital products."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                color="cyan"
                onClick={() => scrollToSection('#portfolio')}
              >
                {data?.ctaText || 'View My Work'} <ArrowRight size={18} />
              </MagneticButton>

              {data?.resumeUrl && (
                <a href={data.resumeUrl} target="_blank" rel="noreferrer">
                  <MagneticButton variant="secondary" color="purple">
                    Download CV <Download size={18} />
                  </MagneticButton>
                </a>
              )}

              <MagneticButton
                variant="outline"
                color="blue"
                onClick={() => scrollToSection('#contact')}
              >
                {data?.ctaSecondaryText || 'Contact Me'} <Mail size={18} />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Side Image Layout */}
          {hasImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="lg:w-2/5 w-full flex justify-center relative"
            >
              <div className="relative w-[250px] h-[320px] sm:w-[300px] sm:h-[400px] md:w-[380px] md:h-[480px]">
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-[2rem] transform rotate-3 opacity-30 blur-xl" />
                <div className="absolute inset-0 bg-dark-800 rounded-[2rem] transform -rotate-3 border border-white/10 overflow-hidden shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={data.heroImage}
                    alt={data.fullName || 'Hero'}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
}
