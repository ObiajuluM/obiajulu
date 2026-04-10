const coreStack = [
  "PYTHON / DJANGO",
  "DART / FLUTTER",
  "JAVASCRIPT / NODE.JS",
  "REACT / TAILWIND",
  "BLOCKCHAIN / WEB3",
  "VYPER / RUST",
  "DOCKER / FIREBASE",
  "POSTGRESQL / REDIS",
];

const philosophy = [
  "MINIMALISM",
  "COMPOSITION",
  "TYPE-DRIVEN DESIGN",
  "PERFORMANCE",
  "SCALABILITY",
];

export default function About() {
  return (
    <section className="py-32" id="about">
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-4">
          <h2 className="font-headline text-4xl font-bold tracking-tighter uppercase mb-8">
            Professional Summary
          </h2>
          <div className="bg-green-500 p-6 inline-block shadow-[0_0_20px_rgba(34,197,94,0.6)]">
            <span className="font-label text-white text-sm tracking-widest">
              STATUS: AVAILABLE FOR WORK
            </span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <div className="space-y-8">
            <p className="font-body text-xl leading-relaxed text-on-surface">
              I am a software engineer dedicated to the craft of digital
              creation. My philosophy centers on the removal of the unnecessary
              stripping away layers until only the essential logic and form
              remain.
            </p>
            <p className="font-body text-xl leading-relaxed text-on-surface">
              With over eight years of experience navigating the complexities of
              full-stack development, I treat code as a medium for solving human
              problems with machine precision. My work is defined by
              performance, scalability, and a relentless pursuit of clarity.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-label text-xs font-bold tracking-widest uppercase mb-4 text-zinc-400 dark:text-zinc-500">
                  Core Stack
                </h4>
                <ul className="font-label text-sm space-y-2">
                  {coreStack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-label text-xs font-bold tracking-widest uppercase mb-4 text-zinc-400 dark:text-zinc-500">
                  Philosophy
                </h4>
                <ul className="font-label text-sm space-y-2">
                  {philosophy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
