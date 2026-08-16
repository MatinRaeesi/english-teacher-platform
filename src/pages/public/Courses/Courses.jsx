import SEO from "../../../components/SEO/SEO"

import Hero from "./sections/Hero/Hero";
import CourseList from "./sections/CourseList/CourseList";
import LearningPath from "./sections/LearningPath/LearningPath";
import FAQ from "./sections/FAQ/FAQ";
import CTA from "./sections/CTA/CTA";
import Reveal from "../../../components/ui/Reveal/Reveal";

const Courses = () => {
  return (
    <>
    <SEO
        title="دوره‌های آموزشی | English Teacher"
        description="آشنایی با دوره‌های آموزشی استاد ریحانه ناهیدیان و مسیر آموزش زبان انگلیسی"
        keywords="درباره دوره‌های آموزشی زبان انگلیسی, مسیر آموزش مدرس انگلیسی"
      />

      <Reveal>
        <Hero />
      </Reveal>

      <Reveal>
        <CourseList />
      </Reveal>

      <Reveal>
        <LearningPath />
      </Reveal>

      <Reveal>
        <FAQ />
      </Reveal>

      <Reveal>
        <CTA />
      </Reveal>
    </>
  );
};

export default Courses;
