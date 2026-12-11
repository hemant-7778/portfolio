import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import SkillBadge from "../components/SkillBadge";
import { skillsData } from "../data/skillsData";

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Technical Toolkit" title="Skills across the full stack" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group, index) => (
            <motion.div key={group.category} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.06 }} className="glass-card rounded-3xl p-6">
              <h3 className="mb-5 font-heading text-lg font-bold text-slate-950 dark:text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => <SkillBadge key={skill} name={skill} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
