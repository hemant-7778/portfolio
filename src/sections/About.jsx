import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { personalData } from "../data/personalData";

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="About" title="Building dependable, end-to-end products" />
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="mx-auto w-full max-w-[360px]">
            <div className="profile-ring rounded-[32px] p-[2px]">
              <img src="/profile.jpg" alt="Hemant Milind Patil" className="h-[420px] w-full rounded-[30px] object-cover object-top" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              Entry-level Full Stack Developer with a 6-month internship at Hummingbyte Technologies. Experienced in secure REST APIs (JWT, Role-Based Access Control) and workflow automation, with strong OOP, Data Structures and Algorithms, and Agile fundamentals. Currently pursuing an MCA. Seeking a Full Stack or Software Developer role.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {personalData.facts.map((fact) => (
                <div key={fact.label} className="glass-card rounded-2xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{fact.label}</p>
                  <p className="mt-2 font-heading font-bold text-slate-900 dark:text-white">{fact.value}</p>
                </div>
              ))}
              <div className="glass-card rounded-2xl p-5 sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Languages</p>
                <p className="mt-2 font-heading font-bold text-slate-900 dark:text-white">English · Marathi · Hindi</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
