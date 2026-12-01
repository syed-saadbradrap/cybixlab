import { Link } from "react-router-dom";
import { icon, img } from "../assets";
import { CircleArrow, Conversation, Crumbs, Cta, Heading, Label, Marquee, ProcessCard } from "../components/Bits";

const principles = [
  [icon.line.focus, "Clarity before complexity", "Start with the real problem. Make the message, the journey and the next step easier to understand."],
  [icon.line.sparkles, "Curiosity in every idea", "Explore different perspectives. Use design and technology with intention, not just because they are new."],
  [icon.line.messages, "Built through collaboration", "Share ideas early, ask useful questions and make room for feedback. The work gets stronger together."],
];

const steps = [
  ["Discover", "We align on goals, audience and ambition before the work begins."],
  ["Design", "We shape the visual and functional direction into a clear direction."],
  ["Build", "We turn the design into a polished digital experience."],
  ["Launch", "We run final checks and take the work live with confidence."],
];

const capabilities = [
  ["Web Design & Development", "Websites with purpose", "web-design"],
  ["Graphic Design", "Visual communication", "graphic-design"],
  ["Brand Design", "Identity with direction", "brand-design"],
  ["Mobile App Development", "Connected experiences", "mobile-apps"],
  ["Digital Marketing", "A clearer digital presence", "digital-marketing"],
  ["Illustration & Animation", "Ideas brought to life", "illustration-animation"],
];

export default function About() {
  return (
    <>
      <section className="phero" style={{ paddingBottom: 90 }}>
        <Crumbs items={[["Home", "/"], ["About Us"]]} />
        <div className="phero__row">
          <h1 className="phero__title">
            <span>About</span>
            <span className="grad-text">Cybix Lab</span>
          </h1>
          <div className="phero__aside">
            <Label>WHO WE ARE</Label>
            <p className="desc">
              A creative digital agency bringing simple design and thoughtful technology together. We turn ideas into brands, websites and digital experiences.
            </p>
          </div>
        </div>
        <div className="about-imgs">
          <img src={img.teamOffice} alt="Creative collaboration at Cybix Lab" />
          <div className="cap-card">
            <img src={img.teamTable} alt="" />
            <div>Different perspectives. Shared ideas. <i>↗</i></div>
          </div>
        </div>
      </section>
      <Marquee />

      <section className="about-who">
        <div className="about-who__card">
          <h3>Where creative thinking meets digital possibility.</h3>
          <img src={img.sculpture} alt="" />
          <small>CYBIX LAB  /  CREATIVE DIGITAL AGENCY</small>
        </div>
        <div className="about-who__copy">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Redefining The World For", "A Better Tomorrow"]} />
          <p className="desc">
            Cybix Lab brings creative and technical thinking into the same conversation. From a brand’s first impression to the way people experience its digital products, we connect the details into one clear direction.
          </p>
          <div className="belief">
            <p>We combine cutting-edge AI with simple design to help businesses of all sizes.</p>
            <small>Smarter conversations. Happier customers. Opportunities for growth.</small>
          </div>
        </div>
      </section>

      <section className="sec sec--panel stack" style={{ gap: 65, paddingTop: 130, paddingBottom: 130 }}>
        <div className="intro" style={{ alignItems: "center" }}>
          <Label center>WHO WE ARE</Label>
          <Heading center lines={["Different skills.", "One considered approach."]} />
        </div>
        <div className="cards3">
          {principles.map(([src, title, text], index) => (
            <article className="principle" key={title}>
              <div className="principle__top">
                <img src={src} alt="" />
                <span>0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="intro intro--center">
          <Label center>WHO WE ARE</Label>
          <Heading center lines={["Built for long-term", "collaboration."]} />
        </div>
        <div className="partner">
          <div className="partner__copy">
            <p className="desc">
              We partner with founders, product teams and marketing leaders who want a thoughtful partner, not just a vendor. We stay close to the work, keep feedback loops short and help teams move from strategy to launch with confidence.
            </p>
            <ul className="benefits">
              {[0, 1, 2].map((n) => <li key={n}><b>{"{•}"}</b>About us</li>)}
            </ul>
            <div style={{ paddingTop: 10 }}><Cta to="/contact">Start a conversation</Cta></div>
          </div>
          <div className="partner__visual">
            <div className="partner__img">
              <div>Close collaboration from day one. <i>↗</i></div>
              <img src={img.partnership} alt="" />
            </div>
            <div className="tags">
              {["Clarity", "Dialogue", "Alignment", "Partnership"].map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--panel">
        <div className="intro intro--center">
          <Label center>WHO WE ARE</Label>
          <Heading center lines={["A clear path from", "idea to launch."]} />
        </div>
        <div className="process4">
          {steps.map(([title, text], index) => <ProcessCard key={title} step={index + 1} title={title} text={text} />)}
        </div>
      </section>

      <section className="sec caps">
        <div className="caps__intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Creative thinking.", "Connected solutions."]} />
          <p className="desc">
            A brand is more than a logo. A digital experience is more than a screen. Our services bring the visual and the functional together, from the first idea to the final detail.
          </p>
          <div style={{ paddingTop: 12 }}><Cta to="/services/brand-design">Let's Talk</Cta></div>
        </div>
        <div className="caps__list">
          {capabilities.map(([name, summary, slug]) => (
            <Link key={name} to={`/services/${slug}`} className={slug === "brand-design" ? "is-hl" : undefined}>
              <div>
                <strong>{name}</strong>
                <span>{summary}</span>
              </div>
              <CircleArrow />
            </Link>
          ))}
        </div>
      </section>

      <Conversation
        label="WHO WE ARE"
        lines={["Good ideas start with", "a conversation."]}
        text="Tell us what you’re building. Let’s explore how design and technology can bring it to life."
      />
    </>
  );
}
