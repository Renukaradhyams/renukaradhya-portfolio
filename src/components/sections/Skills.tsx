import { portfolioData } from "@/data/portfolio";

const { projects, skills, suite } = portfolioData;

const columns = [suite, ...projects];

const tools = [...new Set(columns.flatMap((project) => project.technologies))]
  .map((name) => ({
    name,
    usedOn: columns.map((project) => project.technologies.includes(name)),
  }))
  .sort((a, b) => b.usedOn.filter(Boolean).length - a.usedOn.filter(Boolean).length);

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="wrap py-20 md:py-28">
    <h2 id="skills-title" className="section-title">What I work with</h2>
    <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:gap-16">
      <div>
        <table className="weave w-full text-base">
          <caption className="mb-6 text-left text-lg text-muted-foreground">
            The tools behind each project. A filled strip means I used it there.
          </caption>
          <thead>
            <tr>
              <td className="!bg-none" />
              {columns.map((project) => (
                <th key={project.shortTitle} scope="col" className="p-0 align-bottom font-medium">
                  <span className="project-name">{project.shortTitle}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.name}>
                <th scope="row" className="whitespace-nowrap pr-3 text-left font-semibold">
                  {tool.name}
                </th>
                {tool.usedOn.map((used, index) => (
                  <td key={columns[index].shortTitle}>
                    {used && (
                      <span>
                        <span className="sr-only">Used</span>
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className="space-y-5">
        {skills.map((group) => (
          <div key={group.title}>
            <dt className="text-xl font-bold leading-snug text-primary">{group.title}</dt>
            <dd className="text-muted-foreground">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
