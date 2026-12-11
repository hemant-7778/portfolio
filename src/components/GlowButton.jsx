export default function GlowButton({
  href,
  children,
  variant = "primary",
  download = false,
  className = "",
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2";
  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white shadow-[0_12px_40px_rgba(59,130,246,.28)] hover:-translate-y-1",
    secondary:
      "border border-slate-300 bg-white/70 text-slate-900 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white hover:border-blue-400",
  };
  return (
    <a
      href={href}
      download={download || undefined}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
