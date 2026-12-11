import { useState } from "react";
import { X } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projectsData } from "../data/projectsData";

export default function Projects() {
  const [open, setOpen] = useState(false);

  return (
    <section id="projects" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Selected Work" title="Projects built around real workflows" />
        <div className="grid gap-6 lg:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard key={project.title} project={project} onCaseStudy={() => setOpen(true)} />
          ))}
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="case-title" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-white p-6 shadow-2xl dark:bg-slate-950 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-500">Company project · May–Nov 2025</p>
                <h2 id="case-title" className="mt-2 font-heading text-3xl font-bold text-slate-950 dark:text-white">RD System Case Study</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 dark:border-white/10" aria-label="Close case study"><X size={18} /></button>
            </div>
            <p className="mt-6 leading-8 text-slate-600 dark:text-slate-300">
              A company project focused on replacing a manual recurring deposit process with structured account, installment, payment, fee, closure and loan workflows.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {projectsData[0].highlights.map((item) => <li key={item}>• {item}</li>)}
            </ul>
            <p className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">Source code is private because this was company-owned work.</p>
          </div>
        </div>
      )}
    </section>
  );
}
