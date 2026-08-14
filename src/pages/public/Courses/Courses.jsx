import Hero from "./sections/Hero/Hero";
import CourseList from "./sections/CourseList/CourseList";
import LearningPath from "./sections/LearningPath/LearningPath";
import FAQ from "./sections/FAQ/FAQ";
import CTA from "./sections/CTA/CTA";
import Reveal from "../../../components/ui/Reveal/Reveal";

const Courses = () => {
  return (
    <>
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
