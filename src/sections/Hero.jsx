import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import GlowButton from "../components/GlowButton";
import { personalData } from "../data/personalData";

const HeroScene = lazy(() => import("../components/HeroScene"));
const roles = ["Full Stack Developer", "Java & Spring Boot Developer", "React Developer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [canUse3D, setCanUse3D] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateScene = () => {
      setCanUse3D(window.innerWidth >= 768 && !reducedMotion.matches);
    };
    updateScene();
    window.addEventListener("resize", updateScene);
    return () => window.removeEventListener("resize", updateScene);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setRoleIndex((value) => (value + 1) % roles.length), 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero-section relative flex min-h-[760px] items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:min-h-screen lg:px-8">
      <div className="hero-grid absolute inset-0 opacity-50" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to Full Stack / Software Developer roles
          </p>
          <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-tight text-slate-950 dark:text-white sm:text-6xl md:text-7xl">
            {personalData.name}
          </h1>
          <div className="mt-5 h-[58px] overflow-hidden sm:h-[72px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={roles[roleIndex]}
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="gradient-text font-heading text-2xl font-bold sm:text-3xl"
              >
                {roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            {personalData.headline}
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-slate-500 dark:text-slate-400">
            {personalData.tagline}
          </p>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <MapPin size={16} className="text-blue-500" /> {personalData.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <GlowButton href="#projects">View My Work</GlowButton>
            <GlowButton href="/Hemant_Milind_Patil_Resume.pdf" download variant="secondary">Download Resume</GlowButton>
            <GlowButton href="#contact" variant="secondary">Contact Me</GlowButton>
          </div>
          <div className="mt-7 flex gap-3">
            <a href={personalData.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github size={19} /></a>
            <a href={personalData.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin size={19} /></a>
            <a href={`mailto:${personalData.email}`} aria-label="Email" className="social-link"><Mail size={19} /></a>
          </div>
        </motion.div>
        {canUse3D ? (
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }} className="hero-visual relative h-[420px] lg:h-[600px]" aria-hidden="true">
            <Suspense fallback={<div className="grid h-full place-items-center text-sm text-slate-400">Loading 3D scene…</div>}>
              <HeroScene />
            </Suspense>
          </motion.div>
        ) : (
          <div className="mobile-orbit mx-auto" aria-hidden="true">
            <span className="mobile-orbit__core" />
            <span className="mobile-orbit__ring mobile-orbit__ring--one" />
            <span className="mobile-orbit__ring mobile-orbit__ring--two" />
            <span className="mobile-orbit__spark mobile-orbit__spark--one" />
            <span className="mobile-orbit__spark mobile-orbit__spark--two" />
          </div>
        )}
      </div>
    </section>
  );
}
