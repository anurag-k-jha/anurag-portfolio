"use client";

import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const highlights = [
  { value: "IN202411093544 A1", label: "Published Patent" },
  { value: "Oracle + NPTEL", label: "Verified Certs" },
  { value: "MERN & AI", label: "Full-Stack Builds" },
];

export default function HeroSection() {
  return (
    <section id="home" className="scroll-mt-28 py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E11D48]/30 bg-[#E11D48]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FDA4AF]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            B.Tech CSE · Open to Opportunities
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hello, I&apos;m
            <span className="mt-2 block bg-gradient-to-r from-white via-[#FDA4AF] to-[#E11D48] bg-clip-text text-transparent">
              <TypeAnimation
                sequence={[
                  "Anurag Kumar Jha",
                  1800,
                  "Full-Stack Developer",
                  1400,
                  "MERN Stack Developer",
                  1400,
                  "React & Next.js Engineer",
                  1400,
                  "AI Integration Builder",
                  1400,
                  "Cloud & DevOps Learner",
                  1400,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
            </span>
          </h1>

          <p className="mb-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            I build practical, scalable web applications using React, Next.js,
            and the MERN stack, enhanced with Google Gemini AI. Currently
            pursuing B.Tech CSE at Lovely Professional University while
            exploring cloud computing, software testing, and DevOps.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#E11D48] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E11D48]/25 transition hover:-translate-y-0.5 hover:bg-[#BE123C]"
            >
              Let&apos;s Connect
            </Link>
            <a
              href="/resume.pdf"
              download="Anurag_Kumar_Jha_Resume.pdf"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#09090B]"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.07] bg-[#18181B]/70 px-3.5 py-3"
              >
                <p className="truncate text-sm font-bold text-white">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#E11D48]/35 via-transparent to-white/10 blur-xl"
            />
            <div className="relative h-[290px] w-[290px] overflow-hidden rounded-3xl border border-white/15 bg-[#18181B] shadow-2xl sm:h-[370px] sm:w-[370px]">
              <Image
                src="/images/anurag-profile.jpg"
                alt="Anurag Kumar Jha in formal attire"
                fill
                priority
                sizes="(max-width: 640px) 290px, 370px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
