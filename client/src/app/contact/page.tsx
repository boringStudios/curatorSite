"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Globe, Layers, Palette } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Contact() {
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
    <main className="min-h-screen bg-brand-dark overflow-hidden font-sans selection:bg-brand-rust selection:text-white">
      <Navigation mixBlend={false} />

      {/* Hero Section */}
      <section className="pt-40 md:pt-52 pb-24 px-6 md:px-12 lg:px-[8%]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col"
        >
          <motion.h1
            variants={fadeUpVariant}
            className="text-[clamp(4.5rem,12vw,12rem)] font-black text-brand-accent uppercase tracking-tighter leading-[0.85]"
          >
            LET'S TALK
          </motion.h1>
        </motion.div>
      </section>

      {/* Split Form & Info Section */}
      <section className="flex flex-col md:flex-row w-full min-h-[800px]">
        {/* Left Column: Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-brand-accent p-12 md:p-24 flex flex-col justify-center"
        >
          <form className="flex flex-col gap-12 max-w-xl">
            {/* Name Input */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[clamp(10px,1vw,12px)] font-bold text-brand-dark tracking-[0.1em] uppercase"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="LINDSAY MACRAE"
                className="bg-transparent border-b border-brand-dark/30 py-4 text-[clamp(1.5rem,3.5vw,3rem)] font-black text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:border-brand-dark transition-colors uppercase tracking-tighter w-full"
              />
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[clamp(10px,1vw,12px)] font-bold text-brand-dark tracking-[0.1em] uppercase"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="HELLO@CURATED.COM"
                className="bg-transparent border-b border-brand-dark/30 py-4 text-[clamp(1.5rem,3.5vw,3rem)] font-black text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:border-brand-dark transition-colors uppercase tracking-tighter w-full"
              />
            </div>

            {/* Project Brief */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="brief"
                className="text-[clamp(10px,1vw,12px)] font-bold text-brand-dark tracking-[0.1em] uppercase"
              >
                Project Brief
              </label>
              <textarea
                id="brief"
                placeholder="TELL US ABOUT THE SPACE"
                rows={4}
                className="bg-transparent border-b border-brand-dark/30 py-4 text-[clamp(1.5rem,3.5vw,3rem)] font-black text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:border-brand-dark transition-colors uppercase tracking-tighter w-full resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="button"
                className="bg-brand-dark text-brand-accent font-bold text-[10px] tracking-[0.1em] uppercase px-12 py-5 hover:bg-black transition-colors"
              >
                SEND INQUIRY
              </button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Info & Image Block */}
        <div className="w-full md:w-1/2 flex flex-col h-full md:min-h-[800px]">
          {/* Top Block: Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 bg-[#2a2928] p-12 md:p-24 flex flex-col justify-center gap-10"
          >
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] font-bold text-brand-accent tracking-[0.1em] uppercase">
                Email
              </h4>
              <p className="text-white font-medium text-lg tracking-wide">
                studio@lindsaymacrae.com
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] font-bold text-brand-accent tracking-[0.1em] uppercase">
                Phone
              </h4>
              <p className="text-white font-medium text-lg tracking-wide">
                +1 212 555 0198
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] font-bold text-brand-accent tracking-[0.1em] uppercase">
                Studio
              </h4>
              <p className="text-white font-medium text-lg tracking-wide leading-relaxed">
                42 Mercer Street
                <br />
                New York, NY 10013
              </p>
            </div>
          </motion.div>

          {/* Bottom Block: Image Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-1 relative overflow-hidden group min-h-[600px]"
          >
            <Image
              src="/dd.jpg"
              alt="New Commissions"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center grayscale opacity-50 transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Orange Tint Overlay */}
            <div className="absolute inset-0 bg-brand-rust/80 mix-blend-overlay pointer-events-none" />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Content */}
            <div className="absolute bottom-12 left-12 right-12 z-10 flex flex-col gap-2">
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                NEW COMMISSIONS
              </h3>
              <p className="text-white/80 text-sm font-medium tracking-wide">
                Accepting select projects for Q3 2025.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
