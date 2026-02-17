"use client";

import { motion } from "framer-motion";

export default function BackgroundOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Orb 1 */}
      <motion.div
        className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: "rgba(56,189,248,0.25)" }} // cyan-ish
        animate={{
          x: [0, 80, -30, 0],
          y: [0, 40, 90, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orb 2 */}
      <motion.div
        className="absolute -top-16 -right-28 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: "rgba(167,139,250,0.22)" }} // purple-ish
        animate={{
          x: [0, -70, 40, 0],
          y: [0, 60, 10, 0],
          scale: [1, 0.9, 1.12, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orb 3 */}
      <motion.div
        className="absolute -bottom-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(255,255,255,0.06)" }} // soft white glow
        animate={{
          x: [0, 60, -60, 0],
          y: [0, -40, -10, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
