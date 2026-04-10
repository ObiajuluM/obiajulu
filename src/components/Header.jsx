export default function Header() {
  return (
    <header className="bg-surface text-black dark:text-white font-headline tracking-tight w-full sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <a
          href="#"
          className="flex items-center gap-3 cursor-pointer active:opacity-70"
        >
          <span className="material-symbols-outlined text-2xl">terminal</span>
          <span className="text-xl font-bold tracking-tighter text-black dark:text-white">
            OBIAJULU _ MBANEFO
          </span>
        </a>
        <div className="hidden md:flex gap-8 items-center">
          <a
            className="text-zinc-500 dark:text-zinc-400 font-medium hover:text-black dark:hover:text-white transition-colors duration-200 cursor-pointer active:opacity-70"
            href="#work"
          >
            WORK
          </a>
          <a
            className="text-zinc-500 dark:text-zinc-400 font-medium hover:text-black dark:hover:text-white transition-colors duration-200 cursor-pointer active:opacity-70"
            href="#about"
          >
            ABOUT
          </a>
          <a
            className="text-black dark:text-white font-bold underline underline-offset-8 decoration-2 cursor-pointer active:opacity-70"
            href="mailto:obiajulumbanefo03@gmail.com"
          >
            Contact
          </a>
        </div>
        <div className="md:hidden">
          <span className="material-symbols-outlined">menu</span>
        </div>
      </nav>
    </header>
  );
}
