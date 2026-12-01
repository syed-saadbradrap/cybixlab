import { Link, useParams } from "react-router-dom";
import { icon, img } from "../assets";
import { Conversation, Crumbs, Cta, Faq, Heading, InfoCard, Label, Marquee, ProcessCard } from "../components/Bits";
import { contact, services } from "../data";

const navOrder = ["web-design", "graphic-design", "brand-design", "mobile-apps", "digital-marketing", "video-editing"];
const deliverableIcons = [icon.line.compass, icon.line.aperture, icon.line.type, icon.line.shapes, icon.line.book, icon.line.layers];

const brandExtras = [
  {
    lines: ["A good fit for teams", "shaping their presence."],
    text: "Whether you’re launching a new business, evolving an existing identity or expanding into new markets, brand design helps align your message, visual system and audience experience.",
    cards: [
      [icon.line.compass, "New ventures", "Establish a clear foundation for your brand before launch, so every touchpoint feels intentional from day one.", "Positioning · Messaging · Core identity"],
      [icon.line.refresh, "Evolving brands", "Refresh your identity while keeping the parts that already work, so the new direction feels like a natural next step.", "Audit · Refresh · Guidelines"],
      [icon.line.layers, "Growing teams", "Create a consistent system that scales with your organisation, so every team can communicate with confidence.", "Guidelines · Templates · Applications"],
    ],
  },
  {
    lines: ["A collaborative way", "of working together."],
    text: "We work closely with founders, product teams and marketing leaders to understand the business context, then translate that insight into a brand system that feels authentic and useful.",
    stages: [
      ["Align", "We start with a shared understanding of your goals, audience and priorities so the work is grounded in context."],
      ["Explore", "We explore concepts, share thinking and refine the direction together, using feedback to guide the next step."],
      ["Deliver", "We hand over a practical system, guidelines and final files so your team can put the identity into practice."],
    ],
  },
  {
    lines: ["Before we start", "a few useful things."],
    text: "The more context you can share, the faster we can move from discovery to direction. Here are a few things that help us get started.",
    cards: [
      [icon.line.target, "Goals & audience", "Share who you are talking to, what you want people to remember and how the brand should feel in the market.", "Goals · Audience · Tone"],
      [icon.line.layers, "Existing materials", "Share any existing brand assets, websites, social channels or references that already represent your business.", "Assets · References · Touchpoints"],
      [icon.line.calendar, "Timeline & scope", "Let us know what you need to launch, when you need it and which touchpoints matter most to your business.", "Launch goals · Timeline · Scope"],
    ],
  },
  {
    lines: ["What the journey looks like", "from kickoff to handoff."],
    text: "We keep the process transparent, collaborative and focused on the decisions that matter most to your brand.",
    cards: [
      [icon.line.chat, "Regular check-ins", "We keep you involved at key milestones so you can see the work evolve and provide feedback when it matters.", "Kickoff · Reviews · Final handoff"],
      [icon.line.files, "Practical handoff", "You receive a usable system, not just a presentation. That means guidelines, files and clear next steps.", "Guidelines · Assets · Next steps"],
      [icon.line.spark, "Flexible scope", "We can adapt the scope to fit your priorities, from strategy and identity to guidelines and applications.", "Strategy · Identity · Applications"],
    ],
  },
];

export default function ServicePage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug) || services[0];
  const isBrand = service.slug === "brand-design";
  const sideNav = navOrder.map((s) => services.find((item) => item.slug === s)).filter(Boolean);

  return (
    <>
      <section className="phero shero">
        <Crumbs items={[["Home", "/"], ["Services", "/services/brand-design"], [service.title]]} />
        <div className="shero__row">
          <div className="shero__promise">
            <Label>WHO WE ARE</Label>
            <h1 className="phero__title">
              <span>{service.heroTitle[0]}</span>
              <span className="grad-text">{service.heroTitle[1]}</span>
            </h1>
            <div className="shero__summary">
              <p className="desc">{service.heroText}</p>
              <Cta>Let's Build Your Brand</Cta>
            </div>
          </div>
          <div className="shero__visual">
            <img src={img.brandKnot} alt="" />
            <p>{service.caption}</p>
          </div>
        </div>
      </section>
      <Marquee />

      <section className="sec overview">
        <aside className="svc-nav">
          <h3>Our Services</h3>
          <ul>
            {sideNav.map((item) => (
              <li key={item.slug}>
                <Link to={`/services/${item.slug}`} className={item.slug === service.slug ? "is-active" : undefined}>
                  {item.title} <i>↗</i>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        <div className="overview__copy">
          <Label>WHO WE ARE</Label>
          <Heading lines={service.pictureTitle} />
          {service.picture.map((p) => <p className="desc" key={p}>{p}</p>)}
          <ul className="foundations">
            {service.points.map((point) => (
              <li key={point}><img src={icon.circleCheck} alt="" />{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--panel stack" style={{ gap: 58, paddingTop: 130, paddingBottom: 130 }}>
        <div className="intro" style={{ alignItems: "center" }}>
          <Label center>WHO WE ARE</Label>
          <Heading center lines={service.deliverablesTitle} />
        </div>
        <div className="cards3" style={{ rowGap: 24 }}>
          {service.deliverables.map(([title, text, detail], index) => (
            <InfoCard key={title} img={deliverableIcons[index % 6]} title={title} text={text} detail={detail} />
          ))}
        </div>
        <p className="note-center">Your final deliverables are agreed around your brief, priorities and the touchpoints you need.</p>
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
          {service.steps.map(([title, text], index) => (
            <ProcessCard key={title} large step={index + 1} title={title} text={text} />
          ))}
        </div>
        <div className="prep">
          <h3>What to bring to the table</h3>
          <p>{service.bring}</p>
        </div>
      </section>

      <section className="related">
        <div className="related__intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["Ideas in action.", "Across digital touchpoints."]} />
          <p className="desc">Explore more of our creative and digital work, from visual identity to the experiences it lives in.</p>
          <div style={{ paddingTop: 6 }}>
            <Cta to="/work">View All Case Studies</Cta>
          </div>
        </div>
        <div className="related__cards">
          <Link to="/work" className="wcard">
            <img src={img.cases[2]} alt="" />
            <div><strong>Digital Branding</strong><span>App Design</span></div>
          </Link>
          <Link to="/work" className="wcard">
            <img src={img.cases[1]} alt="" />
            <div><strong>UI/UX Design</strong><span>Web Design</span></div>
          </Link>
        </div>
      </section>

      <section className="sec sec--panel faq-sec" style={{ paddingTop: 130, paddingBottom: 130 }}>
        <div className="faq-sec__intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["A little clarity", "before we begin."]} />
          <p className="desc">Have something else in mind? Tell us about your project and we’ll talk through what you need.</p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <Faq items={service.faqs} />
      </section>

      {isBrand && (
        <section className="sec sec--panel" style={{ paddingTop: 130, paddingBottom: 130 }}>
          {brandExtras.map((block) => (
            <div className="fit" key={block.lines[0]}>
              <Label>WHO WE ARE</Label>
              <Heading lines={block.lines} />
              <p className="desc">{block.text}</p>
              {block.cards && (
                <div className="cards3">
                  {block.cards.map(([src, title, text, detail]) => (
                    <InfoCard key={title} img={src} title={title} text={text} detail={detail} />
                  ))}
                </div>
              )}
              {block.stages && (
                <div className="stages3">
                  {block.stages.map(([title, text], index) => (
                    <ProcessCard key={title} large step={index + 1} title={title} text={text} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      <Conversation
        label="WHO WE ARE"
        lines={isBrand ? ["Your next chapter.", "A brand of your own."] : ["Good ideas start with", "a conversation."]}
        text={isBrand ? "Launching something new or ready for a fresh direction? Let’s talk about your brand." : "Tell us what you’re building. Let’s explore how design and technology can bring it to life."}
      />
    </>
  );
}
