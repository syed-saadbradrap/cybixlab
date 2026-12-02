import { useState } from "react";
import { Link } from "react-router-dom";
import { icon, img } from "../assets";
import { Heading, Label, PageHero, ProcessCard } from "../components/Bits";
import { contact } from "../data";

const helpOptions = [
  "Brand Design",
  "Web Design & Development",
  "Graphic Design",
  "Mobile App Development",
  "Digital Marketing",
  "Illustration & Animation",
  "Not sure yet",
];

const nextSteps = [
  ["Share the idea", "Tell us what you’re building, who it’s for and what you’d like to achieve. Early ideas are welcome."],
  ["Explore the brief", "We talk through your priorities, ask useful questions and explore the design and technology you need."],
  ["Agree a direction", "Together, we define the scope, deliverables and next steps before the project moves forward."],
];

function Field({ label, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}

export default function Contact() {
  const [picked, setPicked] = useState(["Brand Design"]);
  const [sent, setSent] = useState(false);
  const toggle = (option) =>
    setPicked((list) => (list.includes(option) ? list.filter((o) => o !== option) : [...list, option]));

  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Contact Us"]]}
        title={["Let’s Talk", "Possibility."]}
        label="WHO WE ARE"
        text="A new brand, a better website or something still taking shape. Tell us what’s on your mind and let’s find a direction together."
      />

      <section className="inquiry">
        <div className="inquiry__side">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Good ideas start", "with a hello."]} />
          <p className="desc">
            Use the form to introduce your project, or get in touch directly. Share what you know; we can work through the questions together.
          </p>
          <div className="contact-lines">
            <div><span>EMAIL US</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <div><span>CALL US</span><a className="phone" href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a></div>
            <div><span>FIND US</span><p>{contact.address[0]}<br />{contact.address[1]}</p></div>
          </div>
          <div className="brief-box">
            <h3>Still shaping the idea?</h3>
            <p>Start with your goals, your audience and what you’d like to change. You don’t need a finished brief to begin.</p>
          </div>
        </div>

        <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="form__intro">
            <h2>Tell us about your project.</h2>
            <p>A little context goes a long way. Fields marked * are required.</p>
          </div>
          <div className="form__row">
            <Field label="Your name *" placeholder="Full name" required />
            <Field label="Email address *" type="email" placeholder="you@company.com" required />
          </div>
          <div className="form__row">
            <Field label="Company / organisation" placeholder="Company name" />
            <Field label="Phone number" type="tel" placeholder="Include country code" />
          </div>
          <div className="choices">
            <div className="field"><span>What can we help with? *</span></div>
            <p>Choose all that apply.</p>
            <div className="choices__list">
              {helpOptions.map((option) => {
                const on = picked.includes(option);
                return (
                  <button type="button" key={option} className={on ? "is-on" : undefined} onClick={() => toggle(option)} aria-pressed={on}>
                    {on && <img src={icon.check} alt="" style={{ filter: "invert(1)" }} />}
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="form__row">
            <label className="field">
              <span>Estimated budget</span>
              <select defaultValue="lets-discuss" name="budget">
                <option value="lets-discuss">Let’s discuss</option>
                <option value="under-5k">Under $5k</option>
                <option value="5k-15k">$5k – $15k</option>
                <option value="15k-40k">$15k – $40k</option>
                <option value="40k-plus">$40k+</option>
              </select>
            </label>
            <label className="field">
              <span>Preferred timeline</span>
              <select defaultValue="">
                <option value="" disabled>Select a timeframe</option>
                <option>As soon as possible</option>
                <option>1 – 3 months</option>
                <option>3 – 6 months</option>
                <option>Flexible</option>
              </select>
            </label>
          </div>
          <label className="field">
            <span>Your project *</span>
            <textarea required placeholder="What are you working on? Tell us about your goals, your audience and the help you’re looking for." />
          </label>
          <Field label="Website or reference links" placeholder="Share any relevant links (optional)" />
          <label className="consent">
            <input type="checkbox" required />
            <span>I’ve read the <Link to="/privacy" style={{ color: "#fff" }}>Privacy Policy</Link> and <Link to="/terms" style={{ color: "#fff" }}>Terms & Conditions</Link> and agree to be contacted about my inquiry. *</span>
          </label>
          <button type="submit" className="cta" style={{ alignSelf: "flex-start" }}>
            <span className="cta__pill">Submit</span>
          </button>
          {sent && <p className="form__ok">Thanks — your message is in. We’ll reply within two working days.</p>}
        </form>
      </section>

      <section className="sec sec--panel stack" style={{ gap: 60, paddingTop: 130, paddingBottom: 130 }}>
        <div className="intro intro--split">
          <div className="intro">
            <Label>WHO WE ARE</Label>
            <Heading lines={["From the first hello", "to a clear next step."]} />
          </div>
          <p className="desc">A conversation comes before a solution. Here’s how an initial inquiry can become a considered project brief.</p>
        </div>
        <div className="cards3">
          {nextSteps.map(([title, text], index) => (
            <ProcessCard key={title} large black step={index + 1} title={title} text={text} />
          ))}
        </div>
      </section>

      <section className="collab">
        <img src={img.conversation} alt="" />
        <div>
          <Label>WHO WE ARE</Label>
          <Heading lines={["Your perspective.", "Our shared starting point."]} />
          <p className="desc">
            From brand identity to the experiences it lives in, the right direction begins with understanding your business and the people you want to reach.
          </p>
        </div>
      </section>
    </>
  );
}
