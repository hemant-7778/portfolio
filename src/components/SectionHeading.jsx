import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55 }}
      className="mb-10 md:mb-14"
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-blue-400">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}
