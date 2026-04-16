"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function WhoWeAre() {
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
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
    <main className="min-h-screen bg-brand-dark overflow-hidden selection:bg-brand-rust selection:text-white font-sans">
      <Navigation mixBlend={false} />

      {/* Hero Section */}
      <section className="pt-40 md:pt-52 px-6 md:px-12 lg:px-[8%]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col md:flex-row md:items-end justify-between gap-12"
        >
          <div className="flex flex-col">
            <motion.h1 
              variants={fadeUpVariant}
              className="text-[clamp(4.5rem,12vw,12rem)] font-black text-brand-accent uppercase tracking-tighter leading-[0.85]"
            >
              BOLD
              <br />
              CURATOR
            </motion.h1>
          </div>
          <motion.div 
            variants={fadeUpVariant}
            className="md:max-w-sm lg:max-w-md md:pb-6"
          >
            <p className="text-white/80 text-sm md:text-baes tracking-widest leading-relaxed uppercase">
              WE DEFINE SPACE THROUGH THE LENS OF <span className="font-bold italic text-white">RADICAL INTENTIONALITY</span>. NO FRILLS. NO APOLOGIES.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Split Media Section */}
      <section className="mt-24 md:mt-32 w-full flex flex-col md:flex-row">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 relative aspect-square md:aspect-auto md:h-[600px]"
        >
          <Image 
            src="/stairs.png" 
            alt="Stairs" 
            fill 
            className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" 
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-brand-accent p-12 md:p-24 lg:p-32 flex flex-col justify-center"
        >
          <h2 className="text-[clamp(4rem,8vw,8rem)] font-black text-brand-dark uppercase tracking-tighter leading-[0.9] mb-4">
            RAW <br /> SPACE.
          </h2>
          <p className="text-brand-dark/80 font-bold tracking-[0.1em] text-[10px] uppercase">
            Architectural Intensity
          </p>
        </motion.div>
      </section>

      {/* Manifesto Section */}
      <section className="bg-brand-dark py-32 px-6 md:px-12 lg:px-[8%] relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
        >
          {/* <div className="text-brand-accent text-xs font-bold tracking-widest mb-12 flex items-center gap-4">
            <div className="w-4 h-4 bg-brand-accent" />
            01 / MANIFESTO
          </div> */}
          <h2 className="text-[clamp(2.5rem,5.5vw,7rem)] font-black uppercase tracking-tighter leading-[0.95] text-white">
            WE BELIEVE IN THE <span className="text-brand-accent">POWER</span> OF THE VOID. 
            WE STRIP AWAY THE <span className="text-[#555]">NOISE</span> TO UNCOVER 
            THE <span className="italic underline decoration-brand-accent underline-offset-[12px]">SOUL</span> OF A STRUCTURE.
          </h2>
        </motion.div>
      </section>

      {/* Profile Section */}
      <section className="flex flex-col md:flex-row w-full bg-brand-dark">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col justify-center items-start p-12 md:p-24 lg:pl-[16%]"
        >
          <div className="text-brand-accent text-[10px] font-bold tracking-[0.1em] mb-6 uppercase">
            Founder & Visionary
          </div>
          <h2 className="text-[clamp(3rem,6vw,7rem)] font-black text-white uppercase tracking-tighter leading-[0.9] mb-8">
            LINDSAY<br />MACRAE
          </h2>
          <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-12 max-w-sm font-medium tracking-wide uppercase">
            WITH A BACKGROUND IN STRUCTURAL BRUTALISM AND HIGH-FASHION EDITORIAL, LINDSAY MACRAE REDEFINES WHAT IT MEANS TO SOUND AND LOOK LUXURY. HER WORK IS MULTI-FACETED, A DIALOGUE BETWEEN PERMANENCE AND PROVOCATION.
          </p>
          <Link href="/contact">
            <button className="bg-brand-accent text-brand-dark font-bold text-[10px] tracking-[0.1em] uppercase px-10 py-5 hover:bg-brand-rust hover:text-white transition-colors shadow-lg rounded-sm">
              BOOK CONSULTATION
            </button>
          </Link>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 relative h-[500px] md:h-[800px]"
        >
          <Image 
            src="/woman.png" 
            alt="Lindsay Macrae" 
            fill 
            className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" 
          />
        </motion.div>
      </section>

      {/* Awards & Honors */}
      <section className="bg-brand-offwhite py-32 px-6 md:px-12 lg:px-[8%] flex flex-col md:flex-row gap-16 md:gap-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/3"
        >
          <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-black text-brand-dark uppercase tracking-tighter leading-[0.9] mb-8">
            AWARDS & <br /> HONORS
          </h2>
          <div className="w-16 h-1.5 bg-brand-accent" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-12 md:pl-16 border-l border-brand-dark/10"
        >
          <div className="border-b border-brand-dark/10 pb-10">
            <div className="text-brand-accent font-black text-xl mb-3">2024</div>
            <h4 className="text-brand-dark font-black tracking-widest text-sm uppercase mb-2">
              Architectural Digest AD100
            </h4>
            <div className="text-brand-dark/50 text-[10px] uppercase font-bold tracking-widest">
              Design Visionary Award
            </div>
          </div>
          
          <div className="border-b border-brand-dark/10 pb-10">
            <div className="text-brand-accent font-black text-xl mb-3">2023</div>
            <h4 className="text-brand-dark font-black tracking-widest text-sm uppercase mb-2">
              Elle Decor A-List
            </h4>
            <div className="text-brand-dark/50 text-[10px] uppercase font-bold tracking-widest">
              Curated Interiors
            </div>
          </div>
          
          <div className="pb-10 md:pb-0">
            <div className="text-brand-accent font-black text-xl mb-3">2022</div>
            <h4 className="text-brand-dark font-black tracking-widest text-sm uppercase mb-2">
              Frame Awards
            </h4>
            <div className="text-brand-dark/50 text-[10px] uppercase font-bold tracking-widest">
              Residential Interior
            </div>
          </div>
          
          <div>
            <div className="text-brand-accent font-black text-xl mb-3">2021</div>
            <h4 className="text-brand-dark font-black tracking-widest text-sm uppercase mb-2">
              Pritzker Interior Honor
            </h4>
            <div className="text-brand-dark/50 text-[10px] uppercase font-bold tracking-widest">
              Excellence In Brutalism
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3-Image Gallery */}
      <section className="flex w-full h-[300px] md:h-[450px]">
        <div className="w-1/3 relative overflow-hidden group">
          <Image 
            src="https://images.unsplash.com/photo-1600607688066-890987f18a86?q=80&w=800" 
            alt="Abstract Texture 1" 
            fill 
            className="object-cover grayscale group-hover:scale-105 transition-transform duration-1000" 
          />
        </div>
        <div className="w-1/3 relative overflow-hidden group">
          <Image 
            src="https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=800" 
            alt="Abstract Geometric 2" 
            fill 
            className="object-cover grayscale group-hover:scale-105 transition-transform duration-1000" 
          />
        </div>
        <div className="w-1/3 relative overflow-hidden group">
          <Image 
            src="https://images.unsplash.com/photo-1600566753086-00f18efc2065?q=80&w=800" 
            alt="Abstract Texture 3" 
            fill 
            className="object-cover grayscale group-hover:scale-105 transition-transform duration-1000" 
          />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
