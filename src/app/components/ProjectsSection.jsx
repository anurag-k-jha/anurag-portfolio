"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Findbase",
    subtitle: "AI-Assisted Lost & Found Platform",
    description:
      "A lost-and-found platform using AI-assisted matching to help connect reported lost items with found-item records.",
    stack: ["Next.js", "MySQL", "Gemini AI", "Cloudinary"],
    category: "AI",
    gitUrl: "https://github.com/anurag-k-jha/pan-india-lost-and-found",
    previewUrl: "https://pan-india-lost-and-found.vercel.app/",
    initials: "FB",
  },
  {
    title: "TeamChecklist",
    subtitle: "Collaborative Checklist Management System",
    description:
      "A MERN application for managing checklists, tasks, deadlines and collaborative team workflows.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    category: "MERN",
    gitUrl: "https://github.com/anurag-k-jha/teamchecklist-management-system",
    previewUrl: "https://teamchecklist-management-system.vercel.app/",
    initials: "TC",
  },
  {
    title: "Anurag Blog",
    subtitle: "Full-Stack Blogging Platform",
    description:
      "A blogging platform built with the MERN stack, featuring blog content management and user interactions.",
    stack: ["React", "Redux Toolkit", "Express", "MongoDB"],
    category: "MERN",
    gitUrl: "https://github.com/anurag-k-jha/anurag-blog-btech",
    previewUrl: "https://anurag-blog-frontend.vercel.app/",
    initials: "AB",
  },
  {
    title: "Smart Home Buyer Guide",
    subtitle: "AI-Powered Appliance Recommendation Chatbot",
    description:
      "An AI chatbot that helps users compare smart-home appliance features and explore recommendations using Gemini API.",
    stack: ["JavaScript", "HTML", "CSS", "Gemini API"],
    category: "AI",
    gitUrl: "https://github.com/anurag-k-jha/ai-smart-home-appliance-chatbot-anurag",
    previewUrl: "https://chat-anurag.netlify.app/",
    initials: "AI",
  },
  {
    title: "Laundry Slot",
    subtitle: "Hostel Laundry Booking Frontend Prototype",
    description:
      "An interactive frontend prototype for exploring and booking hostel laundry slots. Prototype only, not a production booking service.",
    stack: ["React", "Frontend", "UI"],
    category: "React",
    gitUrl: "https://github.com/anurag-k-jha/Laundry-Slot",
    previewUrl: "https://laundry-slot-pearl.vercel.app/",
    initials: "LS",
  },
];

const filters = ["All", "MERN", "React", "AI"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="scroll-mt-28 border-t border-white/[0.07] py-20"
    >
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
          Selected Work
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Projects
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
          Production apps, AI tools, and interactive prototypes built across the
          stack.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        {filters.map((filter) => {
          const count =
            filter === "All"
              ? projects.length
              : projects.filter((p) => p.category === filter).length;
          const active = activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                active
                  ? "border-[#E11D48] bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/25"
                  : "border-white/10 bg-[#18181B]/80 text-[#D4D4D8] hover:border-[#E11D48]/60 hover:text-white"
              }`}
            >
              <span>{filter === "MERN" ? "MERN Stack" : filter}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[11px] ${
                  active ? "bg-white/20 text-white" : "bg-white/5 text-[#A1A1AA]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
