const links = [
  { label: "EMAIL", href: "mailto:obiajulumbanefo03@gmail.com" },
  { label: "GITHUB", href: "https://github.com/ObiajuluM" },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/obiajulu-mbanefo-846531179/",
  },
];

export default function Contact() {
  return (
    <section className="pb-16">
      <div className="bg-primary text-on-primary p-12 md:p-24 relative overflow-hidden">
        <div className="relative z-10">
          <span className="font-label text-xs tracking-[0.3em] mb-6 block opacity-70">
            TERMINAL_ESTABLISH_CONNECTION_ _ _
          </span>
          <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-12">
            Say Hi, Let&apos;s build the future.
          </h2>
          <div className="flex flex-col md:flex-row gap-12">
            {links.map((link) => (
              <a
                key={link.label}
                className="group flex items-center gap-4"
                href={link.href}
              >
                <span className="font-headline text-2xl font-bold group-hover:text-surface-tint transition-colors">
                  {link.label}
                </span>
                <span className="material-symbols-outlined text-3xl group-hover:translate-x-2 transition-transform">
                  east
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-tint opacity-5 transform skew-x-12 translate-x-24" />
      </div>
    </section>
  );
}
