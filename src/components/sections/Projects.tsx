import { portfolioData } from "@/data/portfolio";

const Projects = () => {
  const { suite, projects } = portfolioData;

  return (
    <div id="work">
      <section aria-labelledby="suite-title" className="wrap py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="suite-title" className="section-title">
              Five systems for {suite.company}
            </h2>
            <p className="mt-5 text-muted-foreground">
              An in-house suite, designed around how the company already works. Two are
              linked here. The others have no public demo, but I'm glad to talk through how
              they're built.
            </p>
            <p className="mt-4 text-muted-foreground">{suite.date}</p>
          </div>
          <dl className="border-t-2 border-primary">
            {suite.systems.map((system) => (
              <div key={system.title} className="grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-2xl font-bold leading-tight text-primary">{system.title}</dt>
                <dd>
                  {system.description}
                  {system.link && (
                    <a
                      href={system.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link mt-1 block w-fit"
                    >
                      {new URL(system.link).hostname}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {system.inProgress && (
                    <span className="ml-2 whitespace-nowrap rounded-sm bg-accent px-2 py-0.5 text-base font-semibold text-accent-foreground">
                      In development
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="clients-title" className="bg-secondary py-20 md:py-28">
        <div className="wrap">
          <h2 id="clients-title" className="section-title">Client projects, all live</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block overflow-hidden border border-input bg-background"
                >
                  <img
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[2/1] w-full object-cover object-left-top"
                  />
                </a>
                <h3 className="mt-5 text-2xl font-bold leading-tight">{project.title}</h3>
                <p className="text-base text-muted-foreground">
                  {project.subtitle}, <span className="whitespace-nowrap">{project.date}</span>
                </p>
                <p className="mt-3">{project.summary}</p>
                <details className="mt-3">
                  <summary className="w-fit cursor-pointer py-1 font-semibold text-primary">
                    What I built<span className="sr-only"> for {project.title}</span>
                  </summary>
                  <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-primary">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </details>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block">
                  Visit site<span className="sr-only">: {project.title} (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
