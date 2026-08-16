import SEO from "../../../components/SEO/SEO"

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
    <SEO
        title="English Teacher | درباره استاد ریحانه ناهیدیان"
        description="آشنایی با استاد ریحانه ناهیدیان و روش تدریس زبان انگلیسی"
        keywords="درباره استاد زبان، بیوگرافی مدرس انگلیسی"
      />
      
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
