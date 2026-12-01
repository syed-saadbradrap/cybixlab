import { Conversation, Heading, Label, PageHero, ProcessCard } from "../components/Bits";
import { services } from "../data";

const steps = [
  ["Discover", "We align on goals, audience and ambition before the work begins."],
  ["Design", "We shape the visual and functional direction into a clear direction."],
  ["Build", "We turn the design into a polished digital experience."],
  ["Launch", "We run final checks and take the work live with confidence."],
];

export default function Process() {
  const brand = services[0];
  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Process"]]}
        title={["A clear path", "to launch."]}
        label="WHO WE ARE"
        text="We align on goals, audience and ambition before the work begins, then keep reviews close enough that the launch is never a surprise."
      />

      <section className="sec sec--panel">
        <div className="intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["A clear path from", "idea to launch."]} />
        </div>
        <div className="process4">
          {steps.map(([title, text], index) => <ProcessCard key={title} step={index + 1} title={title} text={text} />)}
        </div>
      </section>

      <section className="sec">
        <div className="intro intro--split">
          <div className="intro">
            <Label>WHO WE ARE</Label>
            <Heading lines={["From the first question", "to the final detail."]} />
          </div>
          <p className="desc">A collaborative process with a clear direction at every stage. Your feedback helps shape the work as it develops.</p>
        </div>
        <div className="stages4">
          {brand.steps.map(([title, text], index) => <ProcessCard key={title} large step={index + 1} title={title} text={text} />)}
        </div>
        <div className="prep">
          <h3>What to bring to the table</h3>
          <p>{brand.bring}</p>
        </div>
      </section>

      <Conversation
        lines={["Good ideas start with", "a conversation."]}
        text="Tell us what you’re building. Let’s explore how design and technology can bring it to life."
      />
    </>
  );
}
