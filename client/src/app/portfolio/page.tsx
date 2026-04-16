"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Portfolio() {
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
    <main className="min-h-screen bg-brand-dark font-sans overflow-hidden selection:bg-brand-rust selection:text-white">
      {/* Navbar Overlay */}
      <Navigation mixBlend={false} />

      {/* Hero Section */}
      <section className="bg-brand-accent pt-40 md:pt-48 pb-16 px-6 md:px-12 lg:px-[8%]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            variants={fadeUpVariant}
            className="text-[clamp(4.5rem,12vw,14rem)] leading-[0.8] font-black text-brand-dark tracking-tighter uppercase mb-16 lg:mb-24 break-words"
          >
            BOLD<br/>LIVING
          </motion.h1>
          <motion.div 
            variants={fadeUpVariant}
            className="flex flex-col md:flex-row justify-between md:items-end gap-12 border-t border-brand-dark/20 pt-8"
          >
            <p className="text-brand-dark font-black tracking-widest text-[10px] md:text-xs lg:text-sm uppercase max-w-sm">
              HIGH-END RESIDENTIAL INTERIORS DEFINED BY BRUTALIST PRECISION AND OBSESSIVE MATERIALITY.
            </p>
            <div className="text-brand-dark font-black text-[10px] tracking-[0.1em] uppercase flex items-center gap-3">
              EXPLORE THE HOMES <span className="text-lg">↓</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Project 1: Residence 01 Penthouse */}
      <section className="bg-brand-dark text-white py-32 px-6 md:px-12 lg:px-[8%] flex flex-col md:flex-row gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-[60%] relative aspect-[4/3] min-h-[400px] md:min-h-[600px]"
        >
          <Image 
            src="/bg.jpg" 
            fill 
            alt="Penthouse Living Room" 
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full md:w-[40%] relative md:-ml-[8vw] z-10"
        >
          <div className="text-brand-accent font-black tracking-[0.15em] text-[clamp(10px,1vw,12px)] uppercase mb-4">RESIDENCE 01</div>
          <h2 className="text-[clamp(5rem,9vw,11rem)] font-black text-white uppercase tracking-tighter leading-[0.8] mb-8 mix-blend-difference drop-shadow-2xl opacity-90 break-words">
            ES<br/>ENTHO
          </h2>
          <p className="text-white/70 text-[clamp(10px,1vw,14px)] font-semibold tracking-wide leading-relaxed max-w-[min(280px,80vw)] mb-12">
            A refined overview of structural brutalism. Touch finishes and continuous poured surfaces create instant pure sanctuary.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="#">
              <button className="bg-brand-accent text-brand-dark font-black text-[10px] uppercase px-8 py-4 tracking-[0.1em] hover:bg-white transition-colors">
                FULL GALLERY
              </button>
            </Link>
            <Link href="#">
              <button className="border border-white/20 text-white font-black text-[10px] uppercase px-8 py-4 tracking-[0.1em] hover:bg-white/10 transition-colors">
                PROJECT SPECS
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Project 2: TRIBECA LOFT */}
      <section className="bg-brand-dark py-32 px-6 md:px-12 lg:px-[8%] flex flex-col md:flex-row gap-0 lg:gap-12 items-center md:items-end overflow-visible">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col items-start gap-[clamp(2rem,4vw,3rem)] static z-20"
        >
          <h2 className="text-[clamp(4rem,9vw,10rem)] font-black text-brand-accent uppercase tracking-tighter leading-[0.85] mb-4">
            TRIBECA<br/>LOFT
          </h2>
          <div className="relative aspect-square w-full max-w-[min(24rem,80vw)] mb-12 md:mb-0 hidden md:block">
            <Image src="/sink.png" fill alt="Kitchen detail" className="object-cover grayscale" />
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full md:w-1/2 relative bg-brand-dark lg:-ml-12 aspect-[4/5] min-h-[400px] z-10"
        >
          <Image 
            src="/bed.png" 
            fill 
            alt="Tribeca Workspace" 
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 origin-center" 
          />
          
          <div className="absolute -bottom-8 right-0 md:-right-8 bg-brand-accent p-8 md:p-12 drop-shadow-xl z-30">
            <div className="text-brand-dark font-black tracking-widest text-[10px] uppercase">
              02<br/>URBAN<br/>EDGE
            </div>
          </div>
        </motion.div>
      </section>

      {/* Project 3: HAMPTON ESTATE */}
      <section className="bg-white py-32 px-6 md:px-12 lg:px-[8%] text-brand-dark relative z-10 flex flex-col md:flex-row gap-16 md:gap-8 lg:gap-16">
        {/* Left Column (Title & Text) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-[35%] flex flex-col"
        >
          <h2 className="text-[clamp(3.5rem,7vw,8rem)] font-black uppercase tracking-tighter leading-[0.85] mb-8">
            HAMPTON<br/>ESTATE
          </h2>
          <div className="w-12 h-1 bg-brand-dark/20 mb-8" />
          <p className="text-brand-dark/60 text-[clamp(10px,1vw,12px)] font-bold tracking-wide leading-relaxed max-w-[250px] uppercase">
            A pure structural volume. Integrated thoroughly and completely into modernity.
          </p>
        </motion.div>

        {/* Center Column (Tall Image) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-[30%] relative aspect-[2/3] min-h-[500px] overflow-hidden group cursor-pointer"
        >
          <Image src="/sculpt.png" fill alt="Hampton Interior" className="object-cover object-bottom group-hover:scale-105 transition-transform duration-1000" />
        </motion.div>

        {/* Right Column (Stacked Square + Badge) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full md:w-[35%] flex flex-col justify-between gap-12"
        >
          <div className="relative w-full aspect-square md:aspect-[4/3] xl:aspect-square overflow-hidden group cursor-pointer">
            <Image src="/paint.png" fill alt="Hampton Pool" className="object-cover group-hover:scale-110 transition-transform duration-1000" />
          </div>
          
          <div className="bg-brand-accent p-12 pr-16 w-full lg:w-4/5 ml-auto hover:bg-white hover:text-brand-accent transition-colors cursor-pointer group">
            <div className="text-brand-dark group-hover:text-brand-accent font-black tracking-[0.1em] text-[10px] xl:text-xs uppercase flex flex-col gap-3 transition-colors">
              <Home className="w-6 h-6 mb-2" strokeWidth={2} />
              <span>03 COASTAL LUXURY</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Project 4: CHELSEA RESIDENCE */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-32">
        <Image 
          src="/dd.jpg" 
          fill 
          alt="Chelsea Archway" 
          className="object-cover object-center grayscale opacity-30 absolute inset-0 z-0 scale-105" 
        />
        <div className="absolute inset-0 bg-brand-dark/50 z-0 mix-blend-multiply"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center flex flex-col items-center px-4 w-full"
        >
          <h2 className="text-[clamp(3rem,8vw,11rem)] font-black text-white uppercase tracking-tighter leading-[0.85] drop-shadow-2xl">
            CHELSEA<br/>RESIDENCE
          </h2>
          
          <div className="flex gap-4 md:gap-[clamp(1rem,2vw,2rem)] mt-16 mb-20 flex-wrap justify-center max-w-2xl">
            <span className="text-[9px] md:text-xs font-bold tracking-[0.1em] text-white border border-white/20 uppercase px-6 py-3 whitespace-nowrap cursor-pointer hover:bg-white hover:text-brand-dark transition-all duration-300">LIGHTING ART STUDIO</span>
            <span className="text-[9px] md:text-xs font-bold tracking-[0.1em] bg-brand-accent text-brand-dark uppercase px-6 py-3 whitespace-nowrap cursor-pointer hover:bg-white transition-all duration-300 hover:scale-105">MASTER CLASS</span>
            <span className="text-[9px] md:text-xs font-bold tracking-[0.1em] text-white border border-white/20 uppercase px-6 py-3 whitespace-nowrap cursor-pointer hover:bg-white hover:text-brand-dark transition-all duration-300">REFINED RAW</span>
          </div>

          <Link href="#">
            <button className="text-brand-accent uppercase font-black tracking-[0.1em] text-xs hover:text-white transition-all duration-300 hover:tracking-[0.15em] group flex items-center gap-3">
              VIEW FULL GALLERY <span className="group-hover:translate-x-2 transition-transform text-lg">→</span>
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Footer Utility Cards */}
      <section className="bg-[#191919] flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10">
        <Link href="#" className="flex-1 p-10 lg:p-16 flex flex-col gap-8 cursor-pointer group hover:bg-white/5 transition-colors">
          <div className="text-brand-accent font-bold text-sm">—</div>
          <h3 className="text-white text-2xl lg:text-3xl font-black uppercase tracking-tighter">THE ATELIER</h3>
          <p className="text-white/50 text-[10px] md:text-xs font-bold tracking-widest uppercase leading-relaxed max-w-[200px] md:mb-16">Profile of materials, history of craft and structural art.</p>
          <ArrowUpRight strokeWidth={2.5} className="w-5 h-5 text-white opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </Link>
        
        <Link href="#" className="flex-1 p-10 lg:p-16 flex flex-col gap-8 cursor-pointer group hover:bg-white/5 transition-colors">
          <div className="text-brand-accent font-bold text-sm">—</div>
          <h3 className="text-white text-2xl lg:text-3xl font-black uppercase tracking-tighter">THE JOURNAL</h3>
          <p className="text-white/50 text-[10px] md:text-xs font-bold tracking-widest uppercase leading-relaxed max-w-[200px] md:mb-16">Philosophies, essays, and notes on space formulation.</p>
          <ArrowUpRight strokeWidth={2.5} className="w-5 h-5 text-white opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </Link>
        
        <Link href="/contact" className="flex-1 p-10 lg:p-16 flex flex-col gap-8 cursor-pointer group hover:bg-white/5 transition-colors">
          <div className="text-brand-accent font-bold text-sm">—</div>
          <h3 className="text-white text-2xl lg:text-3xl font-black uppercase tracking-tighter">CONSULT</h3>
          <p className="text-white/50 text-[10px] md:text-xs font-bold tracking-widest uppercase leading-relaxed max-w-[200px] md:mb-16">Define your instance. Start a direct conversation.</p>
          <ArrowUpRight strokeWidth={2.5} className="w-5 h-5 text-white opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </Link>
      </section>

      {/* Main Footer */}
      <Footer />
    </main>
  );
}
