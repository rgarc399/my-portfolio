"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import BackgroundOrbs from "./components/BackgroundOrbs";
import RoleType from "./components/RoleType";

export default function Home() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center text-center">
      {/* Moving Orbs */}
      <BackgroundOrbs />

      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-6"
      >
        <Image
          src="/profile.jpg"
          alt="Rene Garcia"
          width={160}
          height={160}
          className="rounded-full border border-white/10 object-cover shadow-lg"
          priority
        />
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        className="text-4xl font-semibold tracking-tight md:text-6xl"
      >
        Rene Xavier Garcia
      </motion.h1>

      {/* Animated roles */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
      >
        <RoleType
          roles={["Project Management", "Data Science", "Software Engineering"]}
        />
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.28 }}
        className="mt-6 flex items-center gap-6"
      >
        <a
          href="https://github.com/YOUR_USERNAME"
          target="_blank"
          rel="noreferrer"
          className="text-white/70 transition hover:text-white"
        >
          <Github size={22} />
        </a>

        <a
          href="https://linkedin.com/in/YOUR_LINKEDIN"
          target="_blank"
          rel="noreferrer"
          className="text-white/70 transition hover:text-white"
        >
          <Linkedin size={22} />
        </a>
      </motion.div>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.38, ease: "easeOut" }}
        className="mt-8"
      >
        <Link
          href="/projects"
          className="rounded-xl bg-white px-6 py-3 text-sm font-medium text-black transition hover:opacity-90"
        >
          View My Work
        </Link>
      </motion.div>
    </section>
  );
}
