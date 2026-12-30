"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>JavaScript, HTML and CSS</li>
        <li>React.js and Next.js</li>
        <li>Node.js and Express.js</li>
        <li>MongoDB and MySQL</li>
        <li>Redux Toolkit and REST APIs</li>
        <li>Git and GitHub</li>
        <li>Docker and Jenkins — learning and practising</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          B.Tech in Computer Science and Engineering (Lateral Entry) —
          Lovely Professional University, expected June 2028.
        </li>
        <li>
          Diploma in Computer Science and Engineering —
          Lovely Professional University, completed July 2025.
          CGPA: 8.14.
        </li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>NPTEL Cloud Computing — 84%</li>
        <li>NPTEL AI for Management — 75%</li>
        <li>NPTEL Probability and Statistics — 69%</li>
        <li>NPTEL Software Testing — 62%</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image
  src="/images/about-image.png"
  alt="Illustration representing my background and interests in software development"
  width={500}
  height={500}
/>
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-base leading-relaxed text-gray-300 lg:text-lg">
  I am a Computer Science and Engineering student at Lovely Professional
  University, interested in building practical web applications and solving
  real-world problems through technology. I work with JavaScript, React,
  Next.js and the MERN stack, and have developed projects involving
  collaborative task management, AI-powered recommendations, blogging and
  lost-and-found management systems. I am also exploring DevOps practices
  and cloud technologies while strengthening my problem-solving skills.
</p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Education{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              {" "}
              Certifications{" "}
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
