import { portfolioData } from "@/data/portfolio";

const Experience = () => {
  const { experience, internships } = portfolioData;

  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-secondary py-20 md:py-28">
      <div className="wrap">
        <h2 id="experience-title" className="section-title">Experience</h2>
        <ol className="mt-10">
          {experience.map((role) => (
            <li
              key={role.title}
              className="grid gap-x-10 gap-y-2 border-t border-input py-8 md:grid-cols-[14rem_1fr]"
            >
              <div className="text-base text-muted-foreground">
                <p className="font-semibold text-foreground">{role.duration}</p>
                <p>{role.location}</p>
              </div>
              <div className="max-w-2xl">
                <h3 className="text-2xl font-bold leading-tight">{role.title}</h3>
                <p className="font-semibold text-primary">{role.company}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-primary">
                  {role.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mt-8 text-2xl font-bold">Internships</h3>
        <ul className="mt-5 grid gap-8 md:grid-cols-3">
          {internships.map((role) => (
            <li key={role.company} className="text-base">
              <p className="text-lg font-bold leading-snug">{role.company}</p>
              <p className="font-semibold text-primary">{role.title}</p>
              <p className="text-muted-foreground">{role.duration}</p>
              <p className="mt-2">{role.description[0]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
