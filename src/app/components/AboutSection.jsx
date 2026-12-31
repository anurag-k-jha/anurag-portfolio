"use client";

import { useState } from "react";

const tabs = ["Skills", "Education", "Certifications", "Achievements"];

const skills = [
  {
    title: "Programming Languages",
    items: "JavaScript, Java, C++, Python",
  },
  {
    title: "Frontend Development",
    items: "HTML, CSS, React.js, Next.js, Redux Toolkit, Tailwind CSS",
  },
  {
    title: "Backend Development",
    items: "Node.js, Express.js, REST APIs",
  },
  {
    title: "Databases",
    items: "MongoDB, MySQL",
  },
  {
    title: "Tools and Platforms",
    items: "Git, GitHub, Linux/Ubuntu, Docker and Jenkins (learning and practising)",
  },
  {
    title: "AI Integration",
    items: "Google Gemini API, Generative AI integration",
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
    result: "CGPA: 8.14",
  },
];

const certifications = [
  "NPTEL Cloud Computing — 84%",
  "NPTEL AI for Management — 75%",
  "NPTEL Probability and Statistics — 69%",
  "NPTEL Software Testing — 62%",
];

const achievements = [
  "Two patent applications filed for a Hybrid Solar and Rainwater-Powered Micro-Hydropower Rooftop Energy System.",
  "Completed a full-stack web development internship at CodeTown EdTech Private Limited (October 2023 – January 2024).",
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("Skills");

  return (
    <section id="about" className="scroll-mt-28 py-16">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
            A little about me
          </p>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
            About Me
          </h2>
          <p className="leading-8 text-[#A1A1AA]">
            I am a Computer Science and Engineering student at Lovely
            Professional University with an interest in full-stack web
            development and practical problem-solving. I build web applications
            using JavaScript, React, Next.js and the MERN stack. My work
            includes collaborative task management, blogging, AI-assisted
            recommendations and lost-and-found solutions. I am also developing
            my knowledge of cloud computing, DevOps and software testing.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="mb-7 flex flex-wrap gap-3 border-b border-[#27272A] pb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "bg-[#E11D48] text-white"
                    : "text-[#A1A1AA] hover:bg-[#27272A] hover:text-white"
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
                  className="rounded-xl border border-[#27272A] bg-[#18181B] p-5"
                >
                  <h3 className="mb-2 font-semibold text-white">
                    {skill.title}
                  </h3>
                  <p className="text-sm leading-7 text-[#A1A1AA]">
                    {skill.items}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Education" && (
            <div className="space-y-4">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#27272A] bg-[#18181B] p-5"
                >
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#E11D48]">
                    {item.institution}
                  </p>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{item.period}</p>
                  {item.result && (
                    <p className="mt-2 text-sm text-[#D4D4D8]">
                      {item.result}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "Certifications" && (
            <div className="space-y-3">
              {certifications.map((certificate) => (
                <div
                  key={certificate}
                  className="rounded-xl border border-[#27272A] bg-[#18181B] p-4 text-sm text-[#E4E4E7]"
                >
                  <span className="mr-3 text-[#E11D48]">✓</span>
                  {certificate}
                </div>
              ))}
              <p className="text-xs leading-6 text-[#71717A]">
                
              </p>
            </div>
          )}

          {activeTab === "Achievements" && (
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement}
                  className="rounded-xl border border-[#27272A] bg-[#18181B] p-4 text-sm leading-7 text-[#E4E4E7]"
                >
                  {achievement}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}