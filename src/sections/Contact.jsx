import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { personalData } from "../data/personalData";

const contactLinks = [
  {
    label: "Email",
    value: personalData.email,
    href: `mailto:${personalData.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: personalData.phone,
    href: "tel:+919119565615",
    icon: Phone,
  },
  {
    label: "Location",
    value: personalData.location,
    icon: MapPin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Contact" title="Let’s build something useful" />
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="contact-panel relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-[0_30px_90px_rgba(0,0,0,.32)] backdrop-blur-xl sm:p-9 lg:p-12"
        >
          <div className="contact-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
                Open to opportunities
              </p>
              <h3 className="max-w-xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Have a role or project in mind?
              </h3>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
                I’m seeking a Full Stack or Software Developer role. Reach out
                directly by email or phone and let’s connect.
              </p>
              <a
                href={`mailto:${personalData.email}`}
                className="contact-email-cta mt-8 inline-flex min-h-14 items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_42px_rgba(59,130,246,.25)] transition hover:-translate-y-1 hover:shadow-[0_18px_52px_rgba(59,130,246,.36)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <Mail size={18} />
                Email me directly
                <ArrowUpRight size={17} />
              </a>
              <div className="mt-7 flex gap-3">
                <a
                  href={personalData.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="social-link"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalData.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="social-link"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            <div className="space-y-3">
              {contactLinks.map(({ label, value, href, icon: Icon }, index) => {
                const content = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-blue-300/10 bg-blue-400/[0.08] text-cyan-200 transition group-hover:border-cyan-300/30 group-hover:bg-cyan-300/[0.12]">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {label}
                      </span>
                      <span className="mt-1 block break-words font-medium text-slate-100">
                        {value}
                      </span>
                    </span>
                    {href && (
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-200"
                      />
                    )}
                  </>
                );
                const className =
                  "group flex min-h-[82px] items-center gap-4 rounded-2xl border border-white/[0.07] bg-slate-950/45 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/20 hover:bg-slate-950/75";

                return href ? (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className={className}
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className={className}
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
