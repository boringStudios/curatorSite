"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavigationProps {
  mixBlend?: boolean;
}

export default function Navigation({ mixBlend = false }: NavigationProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const links = [
    { label: "WHO WE ARE", href: "/who-we-are" },
    { label: "PORTFOLIO", href: "/portfolio" },
  ];

  const isPortfolio = pathname === "/portfolio";

  const getThemeText = () => {
    if (isOpen) return "text-brand-accent";
    if (mixBlend) return "mix-blend-difference text-white/90";
    if (isPortfolio) return "text-brand-dark";
    return "text-[#a1a1aa]";
  };

  return (
    <>
      <nav
        className={`absolute top-0 w-full z-50 flex md:grid md:grid-cols-3 items-center justify-between px-6 md:px-[6vw] py-[4vw] md:py-[2vw] text-xs font-semibold tracking-widest ${getThemeText()}`}
      >
        {/* Mobile Left: Curated */}
        <div
          className={`md:hidden text-[clamp(1.2rem,2vw,1.5rem)] tracking-tight uppercase font-bold relative z-50 ${isOpen ? "text-brand-accent" : isPortfolio ? "text-brand-dark" : "text-white"}`}
        >
          <Link href="/" onClick={() => setIsOpen(false)}>
            Curated
          </Link>
        </div>

        {/* Desktop Left: Contact Us */}
        <div className="hidden md:flex items-center justify-self-start">
          <Link href="/contact">
            <button
              className={`relative px-[2vw] py-[0.8vw] tracking-[0.1em] overflow-hidden group rounded-sm transition-all duration-300 ${
                mixBlend
                  ? "text-white"
                  : isPortfolio
                    ? "text-brand-dark"
                    : "text-brand-accent"
              }`}
            >
              <span
                className={`absolute inset-0 border rounded-sm transition-all duration-300 ${
                  mixBlend
                    ? "border-white"
                    : isPortfolio
                      ? "border-brand-dark"
                      : "border-brand-accent"
                }`}
              />
              <span
                className={`absolute inset-0 scale-x-0 origin-left group-hover:scale-x-100 rounded-sm transition-transform duration-300 ${
                  mixBlend
                    ? "bg-white"
                    : isPortfolio
                      ? "bg-brand-dark"
                      : "bg-brand-accent"
                }`}
              />
              <span className="relative z-10 group-hover:text-brand-dark text-[clamp(10px,0.8vw,12px)] uppercase font-black ">
                Contact Us
              </span>
            </button>
          </Link>
        </div>

        {/* Desktop Center: Curated */}
        <div
          className={`hidden md:flex justify-self-center text-[clamp(1.2rem,2vw,2rem)] tracking-tight uppercase font-bold relative z-50 ${isOpen ? "text-brand-accent" : isPortfolio ? "text-brand-dark" : "text-white"}`}
        >
          <Link href="/" onClick={() => setIsOpen(false)}>
            Curated
          </Link>
        </div>

        {/* Desktop Right: Links */}
        <div className="hidden md:flex justify-self-end items-center">
          <ul className="flex gap-[3vw]">
            {links.map((link) => {
              const isActive = pathname === link.href;

              if (isActive) {
                return (
                  <li
                    key={link.href}
                    className={`${isPortfolio ? "text-brand-dark border-brand-dark" : "text-brand-accent border-brand-accent"} border-b pb-1`}
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                );
              }

              return (
                <li key={link.href} className="relative group pb-1">
                  <Link href={link.href}>
                    <span
                      className={`transition-colors group-hover:text-brand-accent ${mixBlend ? "text-white/90" : isPortfolio ? "text-brand-dark" : ""}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                  <span className="absolute left-0 bottom-0 w-0 h-px bg-brand-accent transition-all duration-300 group-hover:w-full" />
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile Hamburger Toggle (Right) */}
        <button
          className="md:hidden relative z-50 text-brand-accent mix-blend-normal"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu
              size={28}
              className={mixBlend ? "text-white mix-blend-difference" : ""}
            />
          )}
        </button>
      </nav>

      {/* Mobile Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-brand-dark z-40 pt-32 px-8 flex flex-col justify-start min-h-screen border-b-4 border-brand-accent"
          >
            <ul className="flex flex-col gap-10 w-full mt-12">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="text-white text-4xl font-black uppercase tracking-tighter"
                >
                  <Link href={link.href} onClick={() => setIsOpen(false)}>
                    {pathname === link.href ? (
                      <span className="text-brand-accent border-b-4 border-brand-accent pb-2 block w-fit">
                        {link.label}
                      </span>
                    ) : (
                      <span className="hover:text-brand-accent transition-colors block w-fit">
                        {link.label}
                      </span>
                    )}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-16 pt-8 border-t border-white/10 w-full"
            >
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-brand-accent text-brand-dark py-6 text-sm font-black tracking-widest uppercase hover:bg-white transition-colors">
                  Contact Us
                </button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
