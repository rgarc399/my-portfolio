import { projects } from "../lib/projects";
import ProjectCard from "../components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="max-w-2xl text-white/70">
          Case studies and builds. Replace the placeholders with your real work.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
