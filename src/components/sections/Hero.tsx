import Cloth from "@/components/ui/Cloth";
import { portfolioData } from "@/data/portfolio";

const Hero = () => {
  const { name, resumeUrl } = portfolioData.personalInfo;

  return (
    <section aria-labelledby="hero-title">
      <div className="wrap grid items-end gap-x-12 md:grid-cols-[1.45fr_1fr]">
        <div className="pb-10 pt-12 md:self-center md:pb-16 md:pt-16">
          <h1
            id="hero-title"
            className="text-[clamp(2.1rem,11vw,2.75rem)] font-extrabold leading-[0.98] tracking-tight text-primary sm:text-6xl lg:text-7xl"
            style={{ fontStretch: "118%" }}
          >
            I build the software a textile company runs on.
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">
            I'm {name}, software manager and full stack developer at BSC Textiles. I designed and
            delivered its HR, CRM, employee tracking and purchase order systems from scratch, and
            I'm now leading its <span className="whitespace-nowrap">e-commerce</span> platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">See my work</a>
            <a href={resumeUrl} download className="btn btn-outline">Download résumé</a>
          </div>
        </div>
        <img
          src="/Renukaradhya_MS.webp"
          alt={`Portrait of ${name}`}
          width={800}
          height={912}
          className="mx-auto w-64 sm:w-80 md:w-full"
        />
      </div>
      <Cloth animate className="h-28 md:h-40" />
    </section>
  );
};

export default Hero;
