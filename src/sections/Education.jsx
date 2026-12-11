import SectionHeading from "../components/SectionHeading";
import TimelineItem from "../components/TimelineItem";
import { educationData } from "../data/educationData";

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Education" title="Academic foundation" />
        <div className="timeline relative space-y-8">
          {educationData.map((item, index) => <TimelineItem key={item.degree} item={item} index={index} />)}
        </div>
      </div>
    </section>
  );
}
