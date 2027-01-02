import { CodeBracketIcon, EyeIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";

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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#18181B]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D48]/50 hover:shadow-2xl hover:shadow-black/50">
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#27272A] via-[#141417] to-[#3B111E]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(225,29,72,0.22),transparent_60%)]"
        />
        <span className="select-none text-6xl font-black tracking-[0.2em] text-white/[0.08] transition duration-300 group-hover:scale-105 group-hover:text-white/[0.14]">
          {initials}
        </span>

        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-100 backdrop-blur-[2px] transition sm:opacity-0 sm:group-hover:opacity-100">
          {gitUrl && (
            <a
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              title="Source Code"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition hover:scale-105 hover:border-white hover:bg-white hover:text-black"
            >
              <CodeBracketIcon className="h-5 w-5" />
            </a>
          )}
          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live demo`}
              title="Live Demo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition hover:scale-105 hover:border-[#E11D48] hover:bg-[#E11D48] hover:text-white"
            >
              <EyeIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#FDA4AF]">
          {subtitle}
        </p>
        <p className="mt-3.5 flex-1 text-sm leading-7 text-[#A1A1AA]">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/10 bg-[#09090B]/70 px-2.5 py-1 text-xs text-[#D4D4D8]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-sm">
          <div className="flex gap-4">
            {gitUrl && (
              <a
                href={gitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-zinc-200 transition hover:text-[#FDA4AF]"
              >
                Code <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#E11D48] transition hover:text-[#FDA4AF]"
              >
                Live Demo <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
