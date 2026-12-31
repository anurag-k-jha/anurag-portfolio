"use client";

import Link from "next/link";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { title: "Home", path: "#home" },
  { title: "About", path: "#about" },
  { title: "Projects", path: "#projects" },
  { title: "Contact", path: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center px-5 py-4 md:grid-cols-3">
        <Link
          href="/#home"
          className="text-lg font-bold tracking-wide text-white sm:text-xl"
          onClick={() => setMenuOpen(false)}
        >
          ANURAG <span className="text-[#E11D48]">JHA.</span>
        </Link>

        <div className="hidden justify-center md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className="text-sm font-medium text-[#D4D4D8] transition-colors hover:text-[#E11D48]"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end md:hidden">
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-[#3F3F46] p-2 text-white"
          >
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        <div className="hidden md:block" />
      </div>

      {menuOpen && (
        <ul className="border-t border-[#27272A] bg-[#09090B] px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.path} className="py-3">
              <Link
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-[#E4E4E7] hover:text-[#E11D48]"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}