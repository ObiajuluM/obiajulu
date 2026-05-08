const projects = [
  {
    number: "01",
    category: "MYRKLE",
    title: "Your gateway to a decentralized world",
    titleColor: "text-green-500",
    description:
      "Myrkle allows you to access the primary features of any blockchain from a single, unified interface. Built with React and a Python-Django Backend, Myrkle abstracts away the complexities of blockchain interactions and allows you to do things like issue ious, tokens, checks, escrows, and more.",
    linkText: "VIEW LIVE PROJECT",
    url: "https://myrkle.app",
  },
  {
    number: "02",
    category: "WALK IT",
    title: "Get rewarded for walking",
    titleColor: "text-blue-500",
    description:
      "A lifestyle app that turns your daily steps into a rewarding experience. Walk It tracks your steps, converts them into a unique digital currency, and allows you to redeem exclusive rewards from top-tier brands. Built with Flutter and a Python backend.",
    linkText: "EXPLORE REPOSITORY",
    url: "https://github.com/ObiajuluM/trekkn",
  },
  {
    number: "03",
    category: "ALLY",
    titleColor: "text-purple-500",
    title: "Your friend in an emergency",
    description:
      "Ally is an AI-powered, context-aware safety companion that connects you to help when you need it most.",
    linkText: "VISIT WEBSITE",
    url: "https://safetyally.app",
  },
  {
    number: "04",
    category: "FERROUS",
    titleColor: "text-yellow-500",
    title: "Provides you access to the global economy, using your local money",
    description:
      "Ferrous bridges your local currency to a diverse portfolio of tokenized real-world assets. It offer access to a selection of assets like gold, treasuries, bonds, and stablecoin yields, empowering users to invest with zero required crypto expertise.",
    linkText: "VISIT WEBSITE",
    url: "https://ferrous.app",
  },
  {
    number: "05",
    category: "LEARN GENLAYER",
    titleColor: "text-orange-500",
    title: "Build intelligent smart contracts in Python",
    description:
      "A hands-on video series covering how to build and develop intelligent smart contracts in Python on GenLayer — a next-generation blockchain platform that brings AI natively on-chain.",
    linkText: "WATCH PLAYLIST",
    url: "https://www.youtube.com/playlist?list=PLD2RkjdP6rNaMpM8te23dIJLhvHMzwnmJ",
  },
  {
    number: "06",
    category: "LEARN THE XRP LEDGER",
    titleColor: "text-blue-400",
    title: "The cutting-edge blockchain transforming payments",
    description:
      "A comprehensive series exploring the XRP Ledger — its lightning-fast speed, low fees, and scalability that are revolutionizing the world of digital finance and global payments.",
    linkText: "WATCH PLAYLIST",
    url: "https://www.youtube.com/playlist?list=PLD2RkjdP6rNaISFuvRRNSA3Qf2N9K0tlk",
  },
  {
    number: "07",
    category: "QUANTUM DICE",
    titleColor: "text-teal-400",
    title: "Simulating randomness at the quantum level",
    description:
      "A program that simulates a quantum dice on Microsoft's Azure Quantum cloud. Built with Python and Q#, it leverages quantum superposition to generate true randomness — far beyond what classical computers can achieve.",
    linkText: "EXPLORE REPOSITORY",
    url: "https://github.com/ObiajuluM/Quantum-dice",
  },
];

function ProjectCard({
  number,
  category,
  title,
  titleColor,
  description,
  linkText,
  url,
}) {
  return (
    <div className="grid grid-cols-12 gap-8 group">
      <div className="col-span-12 md:col-span-4">
        <span className="font-label text-xs tracking-widest text-surface-tint mb-4 block">
          {number} / {category}
        </span>
        <h3
          className={`font-headline text-3xl font-bold mb-4 ${titleColor || ""}`}
        >
          {title}
        </h3>
      </div>
      <div className="col-span-12 md:col-span-6 md:col-start-6">
        <p className="font-body text-lg text-on-surface mb-8 leading-relaxed">
          {description}
          {number === "01" && (
            <>
              <br />
              <span className="text-green-500">
                Funded by Ripple & Algorand Foundation
              </span>
            </>
          )}
        </p>
        <a
          className="inline-flex items-center gap-2 font-label text-sm font-bold border-b-2 border-primary pb-1 hover:border-surface-tint transition-all duration-300"
          href={url}
        >
          {linkText}
          <span className="material-symbols-outlined text-sm">
            arrow_outward
          </span>
        </a>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section className="py-32 bg-surface-container-low -mx-6 px-6" id="work">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-24">
          <h2 className="font-headline text-[3rem] font-bold tracking-tighter uppercase">
            SOME OF MY WORK
          </h2>
          <span class="font-label text-sm tracking-[0.2em] text-zinc-500">
            TOP <span className="material-symbols-outlined text-sm">east</span>{" "}
            BOTTOM
          </span>
        </div>
        <div className="space-y-32">
          {projects.map((project) => (
            <ProjectCard key={project.number} {...project} />
          ))}
        </div>
        <div className="mt-24 text-center">
          <a
            className="inline-flex items-center gap-2 font-label text-sm font-bold border-b-2 border-primary pb-1 text-gray-400 hover:border-surface-tint transition-all duration-300"
            href="https://github.com/ObiajuluM"
            target="_blank"
            rel="noopener noreferrer"
          >
            SEE MORE ON GITHUB
            <span className="material-symbols-outlined text-sm">east</span>
          </a>
        </div>
      </div>
    </section>
  );
}
