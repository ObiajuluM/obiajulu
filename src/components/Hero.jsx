export default function Hero() {
  return (
    <section className="pt-32 pb-32">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-10">
          <h1 className="font-headline text-[3.5rem] md:text-[6rem] leading-[1.1] font-bold tracking-tighter text-primary mb-12">
            I craft software <span className="text-surface-tint">&amp;</span>{" "}
            elegant user experiences.
          </h1>
          <div className="max-w-xl md:ml-[2%] flex items-start gap-3">
            <div className="material-symbols-outlined text-surface-tint mt-1 text-9xl ">
              code
            </div>
            <p className="font-body text-on-surface-variant leading-relaxed text-xl">
              I enjoy building minimalist websites and mobile apps with a focus
              on clean design, intuitive interfaces, and high-performance
              architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
