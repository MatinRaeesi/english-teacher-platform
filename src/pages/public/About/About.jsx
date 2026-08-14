import Hero from "./sections/Hero/Hero";
import Story from "./sections/Story/Story";
import Method from "./sections/Method/Method";
import Stats from "./sections/Stats/Stats";
import Timeline from "./sections/Timeline/Timeline";
import CTA from "./sections/CTA/CTA";
import Reveal from "../../../components/ui/Reveal/Reveal";

const About = () => {
  return (
    <>
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <Story />
      </Reveal>
      <Reveal>
        <Method />
      </Reveal>
      <Reveal>
        <Stats />
      </Reveal>
      <Reveal>
        <Timeline />
      </Reveal>
      <Reveal>
        <CTA />
      </Reveal>
    </>
  );
};

export default About;
