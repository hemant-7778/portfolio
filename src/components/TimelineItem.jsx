import { motion } from "framer-motion";

export default function TimelineItem({ item, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="relative pl-8 md:pl-12"
    >
      <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-4 border-blue-100 bg-blue-500 shadow-[0_0_22px_rgba(59,130,246,.7)] dark:border-slate-900" />
      <div className="glass-card rounded-2xl p-5 md:p-7">
        <p className="mb-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
          {item.period}
        </p>
        <h3 className="font-heading text-xl font-bold text-slate-950 dark:text-white">
          {item.role || item.degree}
        </h3>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          {item.company || item.institution}
          {item.location ? ` · ${item.location}` : ""}
        </p>
        {item.highlights && (
          <ul className="mt-5 space-y-3">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                {highlight}
              </li>
            ))}
          </ul>
        )}
        {item.details && (
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.details}</p>
        )}
      </div>
    </motion.article>
  );
}
