import { Link } from "react-router-dom";
import { img } from "../assets";
import { Conversation, Heading, Label, PageHero } from "../components/Bits";

const featured = [
  ["Website Design", "A Remodeling Website Built to Book More Jobs", img.latest[0]],
  ["Corporate Website", "A Bold Corporate Site for an Electrical Partner", img.latest[1]],
  ["Social Media", "Social Creatives for a Pet Treats Brand", img.latest[2]],
];

const studies = [
  ["Product Advertisement", "Graphic & Web Design", img.cases[0]],
  ["UI/UX Design", "Web Design", img.cases[1]],
  ["Digital Branding", "App Design", img.cases[2]],
  ["Digital Painting", "Digital Art", img.cases[3]],
];

export default function Work() {
  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Work"]]}
        title={["Fresh from", "the studio."]}
        label="WHO WE ARE"
        text="Case studies and studio projects across brand, web and product. Each one started as a question and left as a system people can use."
      />

      <section className="sec work-sec">
        <div className="intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Fresh From The Studio", "Ideas Made Real"]} />
        </div>
        <div className="work-featured">
          {featured.map(([tag, title, src]) => (
            <Link to="/contact" className="h-work" key={title}>
              <img src={src} alt="" />
              <div className="h-work__meta"><span>{tag}</span><span>Featured project</span></div>
              <h3>{title}</h3>
              <b>View Project</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec sec--panel work-sec">
        <div className="intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Case Studies That", "Reflect Our Expertise"]} />
        </div>
        <div className="work-studies">
          {studies.map(([title, sub, src]) => (
            <Link to="/contact" className="wcard wcard--study" key={title}>
              <img src={src} alt="" />
              <div><strong>{title}</strong><span>{sub}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <Conversation
        lines={["Have a project", "that should be next?"]}
        text="Tell us what you’re building. Let’s explore how design and technology can bring it to life."
      />
    </>
  );
}
