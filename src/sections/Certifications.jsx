import { Award } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { certificationsData } from "../data/certificationsData";

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Credentials" title="Certifications & achievements" />
        <div className="grid gap-5 md:grid-cols-2">
          {certificationsData.map((item, index) => (
            <motion.div key={item} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="glass-card flex gap-4 rounded-2xl p-5 md:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 dark:text-blue-300"><Award size={21} /></span>
              <p className="leading-7 text-slate-700 dark:text-slate-200">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
