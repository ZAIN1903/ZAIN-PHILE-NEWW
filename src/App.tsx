/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function App() {
  const features = [
    "📊 EXPERT ANALYSIS",
    "💰 PROFITABLE TRADES",
    "🔥 DAILY WINNINGS",
  ];

  const logoUrl = "https://i.postimg.cc/50ZBb3d3/photo-6235520532535250430-x.jpg";

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 overflow-hidden relative font-sans">
      {/* Animated Gradient Background */}
      <div 
        className="absolute inset-0 animate-gradient"
        style={{
          background: "linear-gradient(-45deg, #f3f4f6, #60a5fa, #22d3ee, #93c5fd)",
          backgroundSize: "400% 400%"
        }}
      />

      {/* Main Glassmorphism Card */}
      <motion.div
        id="main-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-md bg-white/95 backdrop-blur-[10px] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-6 flex flex-col items-center text-center z-10"
      >
        {/* Logo Section */}
        <div id="logo-container" className="relative mb-6">
          <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden animate-glow">
            <img 
              src={logoUrl} 
              alt="Trading Group Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Header Section */}
        <div id="header-section" className="mb-6">
          <h1 className="text-2xl font-[900] text-[#111827] tracking-tight mb-1 uppercase">
            ZAIN PHILE
          </h1>
          <p className="text-base font-bold text-[#2563eb]">
            15,400+ MEMBERS
          </p>
        </div>

        {/* Feature List */}
        <div id="feature-list" className="w-full flex flex-col gap-[6px] mb-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-blue-50/50 py-[6px] px-4 rounded-[12px] flex items-center justify-center"
            >
              <span className="text-[14px] font-[900] text-[#1f2937]">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Animated Arrows */}
        <div id="arrow-wave" className="flex justify-center gap-4 mb-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            >
              <ChevronDown className="text-[#2563eb] w-6 h-6 stroke-[3]" />
            </motion.div>
          ))}
        </div>

        {/* Main CTA Button */}
        <motion.a
          id="cta-button"
          href="https://t.me/+1j7PDaP5kfBjOTll"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-full bg-gradient-to-r from-[#2563eb] to-[#60a5fa] shadow-lg shadow-blue-500/30 text-white text-[18px] font-[900] tracking-wider uppercase cursor-pointer flex items-center justify-center"
        >
          JOIN TELEGRAM NOW
        </motion.a>

        {/* Agency Footer */}
        <div id="agency-footer" className="mt-8 flex flex-col items-center gap-2">
          <p className="text-[9px] font-bold text-[#9ca3af] tracking-[0.15em]">
            ADS MANAGED BY KRISH AGENCY
          </p>
          <a 
            href="https://t.me/+1j7PDaP5kfBjOTll"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[9px] font-[900] bg-[#f3f4f6] text-[#111827] px-[12px] py-[4px] rounded-full uppercase transition-colors hover:bg-gray-200"
          >
            CONTACT FOR SETUP
          </a>
        </div>
      </motion.div>
    </div>
  );
}
