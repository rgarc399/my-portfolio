import type { Project } from "../lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 transition will-change-transform hover:-translate-y-0.5 hover:bg-white/10">
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(650px 220px at 30% 20%, rgba(56,189,248,0.18), transparent 60%)",
        }}
      />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          {project.roles.map((r) => (
            <span
              key={r}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70"
            >
              {r}
            </span>
          ))}
        </div>

        <h3 className="mt-4 text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm text-white/70">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
              {t}
            </span>
          ))}
        </div>

        {project.href ? (
          <a
            href={project.href}
            className="mt-5 inline-flex text-sm font-medium text-white underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
          >
            View →
          </a>
        ) : null}
      </div>
    </article>
  );
}
