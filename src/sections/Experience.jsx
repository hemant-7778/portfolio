import SectionHeading from "../components/SectionHeading";
import TimelineItem from "../components/TimelineItem";
import { experienceData } from "../data/experienceData";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Experience" title="From learning to shipping" />
        <div className="timeline relative space-y-8">
          {experienceData.map((item, index) => <TimelineItem key={item.company} item={item} index={index} />)}
        </div>
      </div>
    </section>
  );
}
