import Hero, { GeneralSettings } from "./components/Hero";
import LogoMarquee, { LogoMarqueeData } from "./components/LogoMarquee";
import AboutMe from "./components/AboutMe";
import StatsPhilosophy from "./components/StatsPhilosophy";
import Education from "./components/Education";
import AcademicServices from "./components/AcademicServices";
import Articles from "./components/Articles";
import Contact, { SocialLinks } from "./components/Contact";
import Footer from "./components/Footer";
import { readMarkdown, getCategories } from "@/lib/content";

export default function PortfolioProfile() {
  const { data: general } = readMarkdown<GeneralSettings>("settings/general.md");
  const { data: social } = readMarkdown<SocialLinks>("settings/social.md");
  const { data: logos } = readMarkdown<LogoMarqueeData>("settings/logos.md");
  const categories = getCategories();

  return (
    <main className="container mx-auto w-full flex flex-col">
      <Hero general={general} />
      <LogoMarquee data={logos} />
      <AboutMe />
      <StatsPhilosophy />
      <Education />
      <AcademicServices />
      <Articles />
      <Contact social={social} />
      <Footer general={general} categories={categories} />
    </main>
  );
}
