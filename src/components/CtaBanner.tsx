import ctaBg from "@/assets/cta-bg.jpg";

const CtaBanner = () => {
  return (
    <section className="relative w-full py-32 md:py-40 overflow-hidden">
      <img
        src={ctaBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-background/60" />

      <div className="relative z-10 text-center px-6">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-tight">
          The <em className="italic text-accent">best</em> things in life
          <br />
          are worth sharing.
        </h2>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="font-body text-sm bg-foreground text-background px-8 py-3 rounded-full hover:bg-foreground/90 transition-colors">
            Sign Up
          </button>
          <button className="font-body text-sm border border-foreground/40 text-foreground px-8 py-3 rounded-full hover:border-foreground/70 transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
