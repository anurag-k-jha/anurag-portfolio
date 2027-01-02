"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { title: "Home", path: "#home", id: "home" },
  { title: "About", path: "#about", id: "about" },
  { title: "Projects", path: "#projects", id: "projects" },
  { title: "Contact", path: "#contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <nav className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-[#09090B]/80 px-5 py-3.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <Link
            href="/#home"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-2 text-lg font-bold tracking-wide text-white sm:text-xl"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48] transition-transform duration-300 group-hover:scale-125" />
            <span>
              ANURAG <span className="text-[#E11D48]">JHA.</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#E11D48] text-white shadow-sm shadow-[#E11D48]/40"
                        : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {link.title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/#contact"
              className="rounded-full border border-[#E11D48]/40 bg-[#E11D48]/10 px-4 py-1.5 text-sm font-semibold text-[#FDA4AF] transition hover:bg-[#E11D48] hover:text-white"
            >
              Hire Me
            </Link>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-white transition hover:border-[#E11D48]/60 md:hidden"
          >
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {menuOpen && (
          <ul className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3 md:hidden">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    activeId === link.id
                      ? "bg-[#E11D48] text-white"
                      : "text-[#E4E4E7] hover:bg-white/5"
                  }`}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
