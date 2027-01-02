"use client";

import { useState } from "react";

const tabs = ["Skills", "Education", "Certifications", "Achievements"];

const skills = [
  {
    title: "Programming Languages",
    items: ["JavaScript", "Java", "C++", "Python"],
  },
  {
    title: "Frontend Development",
    items: ["HTML", "CSS", "React.js", "Next.js", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Linux/Ubuntu", "Docker", "Jenkins"],
  },
  {
    title: "AI Integration",
    items: ["Google Gemini API", "Generative AI", "Agentic Workflows"],
  },
];

const education = [
  {
    title: "B.Tech — Computer Science and Engineering (Lateral Entry)",
    institution: "Lovely Professional University",
    period: "August 2025 – Expected June 2028",
  },
  {
    title: "Diploma — Computer Science and Engineering",
    institution: "Lovely Professional University",
    period: "August 2022 – July 2025",
    result: "CGPA: 8.18",
  },
];

const certifications = [
  {
    title: "Oracle Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    badge: "Nov 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=0bb623a649c186f821d79b30c765b4b3c0fc96e6631a3377b648ce884841cf39",
  },
  {
    title: "NPTEL Cloud Computing",
    issuer: "NPTEL",
    badge: "84%",
    url: "https://beta.nptel.ac.in/verify/NOC-VKTB-D7TD-YF8ZV",
  },
  {
    title: "NPTEL AI for Management",
    issuer: "NPTEL",
    badge: "75%",
    url: "https://nptel.ac.in/noc/E_Certificate/NOC26CS10S15040002704367124",
  },
  {
    title: "NPTEL Probability and Statistics",
    issuer: "NPTEL",
    badge: "69%",
    url: "https://nptel.ac.in/noc/E_Certificate/NOC26MA41S115049999904367124",
  },
  {
    title: "NPTEL Software Testing",
    issuer: "NPTEL",
    badge: "62%",
    url: "https://beta.nptel.ac.in/verify/NOC-PAHK-T2QS-4K46X",
  },
];

const achievements = [
  {
    tag: "Patent",
    text: "Published Indian Patent (IN202411093544 A1) — Co-inventor of a Hybrid Solar and Rainwater-Powered Micro-Hydropower Rooftop Energy System (Published June 2026), featuring IoT sensor telemetry and a full-stack web/mobile energy management platform.",
    links: [
      {
        label: "View Patent Publication PDF",
        url: "https://drive.google.com/file/d/13e9USR5ALc7B8N0B356Nof_CQGH700wv/view?usp=sharing",
      },
    ],
  },
  {
    tag: "Internship",
    text: "Full Stack Web Developer Intern at CodeTown EdTech Private Limited (Oct 2023 – Jan 2024) — Built frontend and backend features, configured databases, and collaborated on admin workflows.",
    links: [
      {
        label: "Verify Certificate",
        url: "https://www.cert.devtown.in/verify/1tOOqC",
      },
      {
        label: "Verify LOR",
        url: "https://www.cert.devtown.in/verify/Z1B6hER",
      },
    ],
  },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("Skills");

  return (
    <section
      id="about"
      className="scroll-mt-28 rounded-3xl border border-zinc-800/80 bg-[#111115]/80 px-6 py-14 sm:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
            A little about me
          </p>
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About Me
          </h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
            I am a Computer Science and Engineering student at Lovely
            Professional University focused on turning real-world problems into
            functional software. My work spans collaborative MERN applications,
            AI-assisted lost-and-found matching platforms, and intelligent
            product recommendation systems. Beyond web development, I am a
            co-inventor of a published Indian patent (IN202411093544 A1) and
            actively expand across agentic AI, Docker, Jenkins, and testing.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="mb-7 flex flex-wrap gap-2 border-b border-zinc-800 pb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? "bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/25"
                    : "bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "Skills" && (
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill.title}
                  className="rounded-2xl border border-zinc-800/90 bg-[#18181B] p-5 transition hover:border-zinc-700"
                >
                  <h3 className="mb-3 text-sm font-semibold text-white">
                    {skill.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Education" && (
            <div className="space-y-4">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-800/90 bg-[#18181B] p-5 transition hover:border-zinc-700"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    {item.result && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                        {item.result}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#E11D48]">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{item.period}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Certifications" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.url}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-zinc-800/90 bg-[#18181B] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/60 hover:shadow-xl hover:shadow-black/30"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-400">
                      ✓
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug text-white">
                        {cert.title}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-zinc-400">
                          {cert.issuer}
                        </span>
                        <span className="rounded-md border border-[#E11D48]/30 bg-[#E11D48]/10 px-2 py-0.5 text-[11px] font-medium text-rose-300">
                          {cert.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-lg border border-zinc-700 bg-zinc-800/80 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-[#E11D48] hover:bg-[#E11D48] hover:text-white"
                  >
                    Verify ↗
                  </a>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Achievements" && (
            <div className="space-y-4">
  {achievements.map((item, index) => (
    <div
      key={index}
      className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/50"
    >
      <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md bg-indigo-500/10 text-indigo-400 mb-2">
        {item.tag}
      </span>
      <p className="text-sm text-neutral-300 leading-relaxed">{item.text}</p>

      {item.links && item.links.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-3">
          {item.links.map((link, linkIndex) => (
            <a
              key={linkIndex}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 underline underline-offset-4 transition-colors"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  ))}
</div>

          )}
        </div>
      </div>
    </section>
  );
}
