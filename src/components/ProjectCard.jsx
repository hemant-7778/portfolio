import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ project, onCaseStudy }) {
  const tilt = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    surface.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
    surface.style.setProperty("--tilt-y", `${(x - 0.5) * 4}deg`);
    surface.style.setProperty("--glare-x", `${x * 100}%`);
    surface.style.setProperty("--glare-y", `${y * 100}%`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.55 }}
      className="project-card group"
    >
      <div
        className="project-surface glass-card relative overflow-hidden rounded-3xl p-6 md:p-8"
        onPointerMove={tilt}
        onPointerLeave={resetTilt}
      >
        <div className="card-glare" />
        <div className="relative z-10">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                {project.context} · {project.period}
              </p>
              <h3 className="font-heading text-2xl font-bold text-slate-950 dark:text-white md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                {project.subtitle}
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-gradient-to-br from-blue-500/20 to-violet-500/20 p-3 text-blue-500">
              <ArrowUpRight size={20} />
            </span>
          </div>
          <p className="mb-5 leading-7 text-slate-600 dark:text-slate-300">
            {project.description}
          </p>
          <ul className="mb-6 space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mb-7 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-blue-500/15 bg-blue-500/5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {project.caseStudy && (
              <button
                type="button"
                onClick={onCaseStudy}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:bg-white dark:text-slate-950"
              >
                <ExternalLink size={16} /> Case Study
              </button>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-1 dark:border-white/15 dark:text-white"
              >
                <Github size={16} /> Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-1 dark:border-white/15 dark:text-white"
              >
                <ExternalLink size={16} /> Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
