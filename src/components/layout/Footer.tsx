import Cloth from "@/components/ui/Cloth";
import { portfolioData } from "@/data/portfolio";

const Footer = () => {
  const { name, linkedin, github } = portfolioData.personalInfo;

  return (
    <footer>
      <Cloth className="h-12" />
      <div className="wrap flex flex-col gap-4 py-8 text-base sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} {name}
        </p>
        <div className="flex gap-6">
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub</a>
          <a href="#top" className="text-link">Back to top</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
