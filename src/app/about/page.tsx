"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl space-y-8"
      >
        {/* Profile Image */}
        <div className="flex justify-center">
          <Image
            src="/profile.jpg"
            alt="Rene Garcia"
            width={180}
            height={180}
            className="rounded-full border border-white/10 object-cover shadow-xl"
            priority
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          About Me
        </h1>

        {/* Paragraph 1 */}
        <p className="text-lg leading-relaxed text-white md:text-xl">
          I am a multidisciplinary professional working across project management,
          data science, and software engineering. My focus is on building
          structured, high impact solutions that combine technical depth with
          strategic clarity.
        </p>

        {/* Paragraph 2 */}
        <p className="text-lg leading-relaxed text-white md:text-xl">
          I have led initiatives from planning to deployment, collaborated across
          teams, and delivered systems that align execution with measurable results.
          I approach every project with discipline, adaptability, and attention
          to detail.
        </p>
      </motion.div>
    </section>
  );
}
