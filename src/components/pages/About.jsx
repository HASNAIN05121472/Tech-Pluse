import AboutHero from "../views/about/AboutHero";
import MissionVision from "../views/about/MissionVision";
import Journey from "../views/about/Journey";
import Team from "../views/about/Team";
import ValuesCta from "../views/about/ValuesCta";

const About = () => {
  return (
    <main className="flex-grow">
      <AboutHero />
      <MissionVision />
      <Journey />
      <Team />
      <ValuesCta />
    </main>
  );
};

export default About;
