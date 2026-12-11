import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);

      let current = "home";
      for (const [id] of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-slate-200/20">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <header className="fixed inset-x-0 top-2 z-[60] px-3 sm:px-5">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-slate-950/80 px-4 shadow-lg shadow-black/20 backdrop-blur-xl" aria-label="Main navigation">
          <button type="button" onClick={() => navigate("home")} className="font-heading text-base font-bold tracking-tight text-slate-950 dark:text-white">
            Hemant<span className="text-blue-500">.dev</span>
          </button>
          <div className="hidden items-center gap-1 lg:flex">
            {links.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${active === id ? "bg-blue-500/10 text-blue-300" : "text-slate-300 hover:text-white"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl text-slate-200 lg:hidden" aria-expanded={open} aria-label="Toggle navigation menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        {open && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-slate-950/95 p-3 shadow-xl backdrop-blur-xl lg:hidden">
            {links.map(([id, label]) => (
              <button key={id} type="button" onClick={() => navigate(id)} className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium ${active === id ? "bg-blue-500/10 text-blue-300" : "text-slate-200"}`}>
                {label}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
