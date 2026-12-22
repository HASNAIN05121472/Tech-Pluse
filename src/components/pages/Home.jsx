import Hero from "../views/home/Hero";
import TechStack from "../views/home/TechStack";
import Stats from "../views/home/Stats";
import Featured from "../views/home/Featured";
import Testimonial from "../views/home/Testimonial";
import Pricing from "../views/home/Pricing";
import Faq from "../views/home/Faq";
import CtaBanner from "../views/home/CtaBanner";

const Home = () => {
  
  return (
    <main className="flex-grow">
    
      <Hero />
      <TechStack />
      <Stats />
      <Featured />
      <Testimonial />
      <Pricing />
      <Faq />
      <CtaBanner />
    </main>
  );
};

export default Home;
