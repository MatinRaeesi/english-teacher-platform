import SEO from "../../../components/SEO/SEO";

import Hero from "./sections/Hero/Hero";
import Features from "./sections/Features/Features";
import Teacher from "./sections/Teacher/Teacher";
// import Testimonials from "./sections/Testimonials/Testimonials";
import CTA from "./sections/CTA/CTA";
import Reveal from "../../../components/ui/Reveal/Reveal";

const Home = () => {
  return (
    <>
      <SEO
        title=" صفحه اصلی | ریحانه ناهیدیان"
        description="آموزش زبان انگلیسی با استاد ریحانه ناهیدیان"
        keywords="درباره ما, روش تدریس زبان انگلیسی, استاد زبان"
      />

      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <Features />
      </Reveal>
      <Reveal>
        <Teacher />
      </Reveal>
      {/* <Reveal>
        <Testimonials />
      </Reveal> */}
      <Reveal>
        <CTA />
      </Reveal>
    </>
  );
};

export default Home;
