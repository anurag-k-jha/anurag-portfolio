import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B]/90 px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-base font-bold tracking-wide text-white">
            ANURAG <span className="text-[#E11D48]">JHA.</span>
          </p>
          <p className="mt-1 text-xs text-[#71717A]">
            © {new Date().getFullYear()} Anurag Kumar Jha. All rights reserved.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#A1A1AA]">
          {footerLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
