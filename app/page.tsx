import Hero from "./components/Hero";
import LogoMarquee from "./components/LogoMarquee";
import AboutMe from "./components/AboutMe";
import StatsPhilosophy from "./components/StatsPhilosophy";
import Education from "./components/Education";
import AcademicServices from "./components/AcademicServices";
import Articles from "./components/Articles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function PortfolioProfile() {
  return (
    <main className="container mx-auto w-full flex flex-col">
      <Hero />
      <LogoMarquee />
      <AboutMe />
      <StatsPhilosophy />
      <Education />
      <AcademicServices />
      <Articles />
      <Contact />
      <Footer />
    </main>
  );
}
