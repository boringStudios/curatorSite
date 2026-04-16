"use client";

import { motion, Variants } from "framer-motion";
import { Quote, Share2, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Home() {
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <main className="min-h-screen bg-brand-dark overflow-hidden selection:bg-brand-rust selection:text-white">
      {/* Navbar overlay */}
      <Navigation mixBlend={true} />

      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex items-center justify-start overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0 origin-center"
          animate={{ scale: [1.02, 1.08, 1.02] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Image
            src="/bg.jpg"
            alt="Interior Hero"
            fill
            className="object-cover object-center scale-105"
            priority
          />
          <div className="absolute inset-0 bg-brand-dark/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-transparent to-transparent" />
        </motion.div>

        {/* Curated Centered */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <motion.h1
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="text-[clamp(6rem,16vw,19rem)] font-black text-white leading-[0.85] tracking-tight uppercase"
          >
            Curated
          </motion.h1>
        </div>

        {/* Text bottom left */}
        <div className="absolute bottom-12 left-6 md:left-[6vw] md:bottom-[4vw] z-10 pointer-events-none max-w-sm">
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="text-white/80 text-sm md:text-base font-medium leading-relaxed uppercase tracking-wider"
          >
            We curate environments that command silence through volume. A fusion
            of brutalist geometry and high-fashion textures.
          </motion.p>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="bg-brand-dark py-20 md:py-28 px-6 md:px-12 lg:px-[8%] relative z-20">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-[clamp(3rem,6vw,6rem)] font-black text-white tracking-tighter uppercase leading-[0.9]"
          >
            Recent
            <br />
            Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden md:block w-[100px] h-[2px] bg-brand-accent origin-left mb-2"
          />
        </div>

        {/* Two-column collage layout, each column independently stacked */}
        <div className="flex gap-4 md:gap-5 w-full">
          {/* LEFT COLUMN — ~58% wide */}
          <div className="flex flex-col gap-4 md:gap-5 w-[58%] shrink-0">
            {/* Row 1: sink.png (dark kitchen) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="group cursor-pointer"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden">
                <Image
                  src="/sink.png"
                  alt="Dark Kitchen with Marble Island"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-out"
                />
              </div>
              {/* White strip bar */}
              <div className="bg-white px-5 py-3">
                <h3 className="text-xs md:text-sm font-black uppercase tracking-[0.1em] text-brand-dark">
                  Sturdy sink
                </h3>
              </div>
            </motion.div>

            {/* Row 2: paint.png (grayscale office — Monolith Study) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="group cursor-pointer"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-[1s]">
                <Image
                  src="/paint.png"
                  alt="Monolith Study Office"
                  fill
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-out"
                />
              </div>
              <div className="bg-white px-5 py-3">
                <h3 className="text-xs md:text-sm font-black uppercase tracking-[0.1em] text-brand-dark">
                  Monolith Study
                </h3>
              </div>
            </motion.div>

            {/* Explore the Archive Button Moved Here */}
            <div className="flex justify-start mt-8">
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-brand-accent text-brand-dark px-10 py-5 text-xs font-bold tracking-[0.08em] uppercase hover:bg-white transition-colors rounded-sm shadow-md"
                >
                  Explore the Archive
                </motion.button>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — remaining ~42% */}
          <div className="flex flex-col gap-4 md:gap-5 flex-1 mt-[8%]">
            {/* Row 1: sculpt.png (has SCULPT text baked in) */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative w-full aspect-[2/3] overflow-hidden">
                <Image
                  src="/sculpt.png"
                  alt="Sculpt — Orange Chair"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-out"
                />
              </div>
            </motion.div>
            {/* Coral decorative block + Row 2: bed.png */}
            <div className="flex gap-0">
              {/* Peach/coral accent block — left side */}
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="hidden md:flex w-[36px] shrink-0 bg-brand-coral origin-top items-center justify-center"
              >
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  className="text-xs md:text-sm font-black uppercase tracking-[0.1em] text-brand-dark whitespace-nowrap -rotate-90"
                >
                  FEATURED ROOM
                </motion.span>
              </motion.div>

              {/* bed.png */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="group cursor-pointer flex-1"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden">
                  <Image
                    src="/bed.png"
                    alt="Grey Bedroom with Orange Accents"
                    fill
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-out"
                  />
                </div>
              </motion.div>
            </div>{" "}
          </div>
        </div>
      </section>

      {/* Redesigned Let's Talk CTA */}
      <section className="bg-brand-dark py-40 px-6 md:px-12 lg:px-[8%] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 flex flex-col items-center w-full"
        >
          <h2 className="text-[clamp(3rem,8vw,10rem)] font-black text-white uppercase tracking-tighter drop-shadow-2xl mb-8 leading-[0.85]">
            START A <br /> <span className="text-brand-accent">DIALOGUE</span>
          </h2>
          <p className="text-white/60 text-[clamp(10px,1.5vw,14px)] mb-12 font-bold tracking-[0.1em] uppercase max-w-lg leading-relaxed px-4">
            Available for international commissions and high-end architectural
            styling. Step into the void.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-brand-accent text-brand-dark px-12 py-6 text-[10px] font-black tracking-[0.15em] uppercase hover:bg-white transition-colors shadow-2xl"
            >
              Initiate Contact
            </motion.button>
          </Link>
        </motion.div>

        {/* Subtle background element */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-5">
          <div className="w-[80vw] h-[80vw] rounded-full border-[2px] border-white" />
          <div className="absolute w-[60vw] h-[60vw] rounded-full border-[2px] border-white" />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
