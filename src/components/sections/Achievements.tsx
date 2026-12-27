import { portfolioData, type Milestone } from "@/data/portfolio";

const MilestoneList = ({ title, items }: { title: string; items: Milestone[] }) => (
  <div>
    <h2 className="section-title !text-3xl sm:!text-4xl">{title}</h2>
    <ul className="mt-6 border-t-2 border-primary">
      {items.map((item) => (
        <li key={item.title} className="flex justify-between gap-6 border-b py-4">
          <div>
            <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
            <p className="text-base text-muted-foreground">{item.detail}</p>
          </div>
          <p className="shrink-0 pt-0.5 text-base font-medium">{item.year}</p>
        </li>
      ))}
    </ul>
  </div>
);

const Achievements = () => (
  <section id="education" aria-label="Education and recognition" className="wrap grid gap-14 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
    <MilestoneList title="Education" items={portfolioData.education} />
    <MilestoneList title="Recognition" items={portfolioData.recognition} />
  </section>
);

export default Achievements;
