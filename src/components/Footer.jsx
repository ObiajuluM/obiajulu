const links = [
  { label: "EMAIL", href: "mailto:obiajulumbanefo03@gmail.com" },
  { label: "GITHUB", href: "https://github.com/ObiajuluM" },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/obiajulu-mbanefo-846531179/",
  },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-low text-black dark:text-white font-label text-xs uppercase tracking-widest w-full mt-32">
      <div className="w-full px-6 py-16 flex flex-col md:flex-row justify-between items-start gap-8 max-w-7xl mx-auto">
        <div className="flex flex-col gap-2">
          <span className="font-bold text-zinc-500">
            ©2026 OBIAJULU IS AWESOME
          </span>
        </div>
        <div className="flex gap-12">
          {links.map((link) => (
            <a
              key={link.label}
              className="text-zinc-500 dark:text-zinc-400 transition-all duration-300 hover:underline decoration-zinc-400 underline-offset-4"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="text-zinc-400 font-medium">
          V.2.4.2026 / STABLE_RELEASE
        </div>
      </div>
    </footer>
  );
}
