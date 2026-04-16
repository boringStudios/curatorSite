"use client";

import { Share2, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-accent text-brand-dark py-20 px-8 md:px-[10%] relative overflow-hidden">
      <div className="absolute top-10 left-8 opacity-10 pointer-events-none">
        <h1 className="text-[clamp(6rem,15vw,18rem)] font-black leading-none tracking-tighter text-brand-dark">
          CURATED
        </h1>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between pt-32 md:pt-[clamp(8rem,12vw,14rem)] pb-10">
        <div className="mb-12 md:mb-0">
          <h4 className="text-[clamp(14px,1vw,18px)] font-black uppercase tracking-[0.1em] mb-4">The Studio</h4>
          <p className="text-[clamp(12px,1vw,14px)] font-bold opacity-80 leading-relaxed uppercase tracking-wider">
            182 Muir Street, Penthouse
            <br />
            New York, NY 10014
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          <ul className="flex flex-col gap-4 text-[clamp(10px,0.8vw,12px)] font-black uppercase flex-1 tracking-[0.1em] opacity-90">
            <li className="group cursor-pointer flex items-center">
              <span className="w-0 h-px bg-white transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2" />
              <span className="group-hover:text-white group-hover:opacity-100 transition-opacity">
                Newsletter
              </span>
            </li>
            <li className="group cursor-pointer flex items-center">
              <span className="w-0 h-px bg-white transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2" />
              <span className="group-hover:text-white group-hover:opacity-100 transition-opacity">
                Press
              </span>
            </li>
            <li className="group cursor-pointer flex items-center">
              <span className="w-0 h-px bg-white transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2" />
              <span className="group-hover:text-white group-hover:opacity-100 transition-opacity">
                Privacy Policy
              </span>
            </li>
            <li className="group cursor-pointer flex items-center">
              <span className="w-0 h-px bg-white transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2" />
              <span className="group-hover:text-white group-hover:opacity-100 transition-opacity">
                Terms of Service
              </span>
            </li>
          </ul>
          <div className="flex flex-col items-start md:items-end gap-16 justify-between flex-1 mt-8 md:mt-0">
            <div className="flex gap-6 group">
              <Share2 className="w-5 h-5 hover:text-white hover:scale-110 cursor-pointer transition-all duration-300" />
              <Globe className="w-5 h-5 hover:text-white hover:scale-110 cursor-pointer transition-all duration-300" />
            </div>
            <div className="text-[clamp(8px,0.7vw,10px)] tracking-widest uppercase opacity-60 font-bold">
              © 2024 The Curator Studio. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
