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
              Cybix Lab is a forward-thinking digital agency committed to delivering high-quality design and development solutions for businesses of all sizes.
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
          <img src={img.sculpture} alt="Creative digital design work at Cybix Lab" />
          <small>CYBIX LAB  /  CREATIVE DIGITAL AGENCY</small>
        </div>
        <div className="about-who__copy">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Redefining The World For", "A Better Tomorrow"]} />
          <p className="desc">
            We specialize in website design, mobile application development, branding, and creative content, helping businesses establish a strong and memorable online presence. Our approach blends modern aesthetics with functionality, ensuring every project is user-friendly, visually striking, and strategically aligned with our client’s goals.
          </p>
          <div className="belief">
            <p>With a focus on innovation, detail, and performance, Cybix Lab turns ideas into powerful digital experiences that grow with your business.</p>
            <small>Quality. Affordability. Fast turnaround.</small>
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
              At Cybix Lab, we blend creativity, technology, and strategy to deliver tailored digital solutions. Trusted for quality, affordability, and fast turnaround, we turn ideas into scalable, stunning results—on time and on budget.
            </p>
            <div style={{ paddingTop: 10 }}><Cta to="/contact">Start a conversation</Cta></div>
          </div>
          <div className="partner__visual">
            <div className="partner__img">
              <div>Close collaboration from day one. <i>↗</i></div>
              <img src={img.partnership} alt="" />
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
            We offer a full range of digital services including website design, mobile app development, branding, graphic design, and video editing—clean, modern, and user-friendly solutions that help businesses grow and stand out online.
          </p>
          <div style={{ paddingTop: 12 }}><Cta to="/services/brand-design">Let's Talk</Cta></div>
        </div>
        <div className="caps__list">
          {capabilities.map(([name, summary, slug]) => (
            <Link key={name} to={`/services/${slug}`}>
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
