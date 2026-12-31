"use client";

import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="home" className="scroll-mt-28 py-12 sm:py-16 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
            Computer Science & Engineering
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hello, I&apos;m
            <span className="mt-2 block text-[#E11D48]">
              <TypeAnimation
                sequence={[
                  "Anurag Kumar Jha",
                  1800,
                  "Full-Stack Developer",
                  1400,
                  "MERN Stack Developer",
                  1400,
                  "React.js Developer",
                  1400,
                  "Next.js Developer",
                  1400,
                  "Frontend Developer",
                  1400,
                  "Backend Developer",
                  1400,
                  "Software Testing Enthusiast",
                  1400,
                  "Cloud Computing Learner",
                  1400,
                  "DevOps Learner",
                  1400,
                  "AI Integration Enthusiast",
                  1400,
                  "Technical Writer",
                  1400,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
            </span>
          </h1>

          <p className="mb-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            I&apos;m a Computer Science and Engineering student at Lovely
            Professional University, focused on building practical web
            applications using JavaScript, React, Next.js and the MERN stack.
            I enjoy solving problems, creating useful digital products, and
            exploring AI integration, cloud computing and DevOps.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#E11D48] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#BE123C] hover:text-white"
            >
              Let&apos;s Connect
            </Link>

            <a
              href="/resume.pdf"
              download="Anurag_Kumar_Jha_Resume.pdf"
              className="inline-flex items-center justify-center rounded-full border border-[#52525B] px-7 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#18181B]"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative h-[280px] w-[280px] overflow-hidden rounded-2xl border border-[#3F3F46] bg-[#18181B] shadow-2xl sm:h-[360px] sm:w-[360px]">
            <Image
              src="/images/anurag-profile.jpg"
              alt="Anurag Kumar Jha in formal attire"
              fill
              priority
              sizes="(max-width: 640px) 280px, 360px"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}