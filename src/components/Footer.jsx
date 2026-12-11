import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalData } from "../data/personalData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 px-4 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-sm text-slate-500 dark:text-slate-400">© 2026 {personalData.name}</p>
        <div className="flex items-center gap-2">
          <a href={personalData.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github size={17} /></a>
          <a href={personalData.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin size={17} /></a>
          <a href={`mailto:${personalData.email}`} aria-label="Email" className="social-link"><Mail size={17} /></a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="social-link"><ArrowUp size={17} /></button>
        </div>
      </div>
    </footer>
  );
}
