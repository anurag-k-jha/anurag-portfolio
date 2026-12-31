export default function Footer() {
  return (
    <footer className="border-t border-[#27272A] px-5 py-8 text-center">
      <p className="text-sm font-semibold tracking-wide text-white">
        ANURAG <span className="text-[#E11D48]">JHA.</span>
      </p>

      <p className="mt-3 text-sm text-[#71717A]">
        © {new Date().getFullYear()} Anurag Kumar Jha. All rights reserved.
      </p>
    </footer>
  );
}