import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";

export default function ProjectCard({
  title,
  subtitle,
  description,
  stack,
  gitUrl,
  previewUrl,
  initials,
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#27272A] bg-[#18181B] transition duration-300 hover:-translate-y-1 hover:border-[#52525B]">
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#3F1D2B]">
        <span className="text-6xl font-black tracking-widest text-white/10">
          {initials}
        </span>

        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/55 opacity-100 transition sm:opacity-0 sm:hover:opacity-100">
          {gitUrl && (
            <a
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              title="View source code"
              className="rounded-full border border-white/50 p-3 text-white transition hover:bg-white hover:text-black"
            >
              <CodeBracketIcon className="h-6 w-6" />
            </a>
          )}

          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live demo`}
              title="Open live demo"
              className="rounded-full border border-white/50 p-3 text-white transition hover:bg-white hover:text-black"
            >
              <EyeIcon className="h-6 w-6" />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="mt-1 text-sm font-medium text-[#E11D48]">{subtitle}</p>

        <p className="mt-4 flex-1 text-sm leading-7 text-[#A1A1AA]">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#3F3F46] px-3 py-1 text-xs text-[#D4D4D8]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          {gitUrl && (
            <a
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-[#E11D48] underline-offset-4 hover:text-[#E11D48]"
            >
              Source Code
            </a>
          )}

          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-[#E11D48] underline-offset-4 hover:text-[#E11D48]"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}