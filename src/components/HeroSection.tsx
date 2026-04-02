import { ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center overflow-hidden">
      <img
        src={heroBg}
        alt="Luxury curated products"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-background/40" />

      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-3xl">
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] text-foreground animate-fade-in-up">
          Curated by the{" "}
          <em className="italic text-accent">obsessed,</em>
          <br />
          not the algorithm.
        </h1>
        <p className="mt-6 font-body text-foreground/70 text-lg md:text-xl max-w-md opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Shop the recommendations of the world's most trusted curators.
        </p>

        <button
          className="mt-10 w-10 h-10 rounded-full border border-foreground/30 flex items-center justify-center text-foreground/50 hover:text-foreground hover:border-foreground/60 transition-colors opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
