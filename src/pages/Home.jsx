import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { decor, icon, img } from "../assets";
import { Cta, Marquee } from "../components/Bits";
import { quotes } from "../data";

function HomeLabel({ children, center }) {
  return (
    <p className={`label label--home${center ? " label--center" : ""}`}>
      <img src={icon.labelSpark} alt="" />
      {children}
    </p>
  );
}

/** Pin left column while page scroll moves the right side (no inner scrollbar / no fixed height). */
function usePinLeft(sectionRef, slotRef, leftRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const slot = slotRef.current;
    const left = leftRef.current;
    if (!section || !slot || !left) return;

    const clear = () => {
      left.classList.remove("is-fixed", "is-bottom");
      left.style.top = "";
      left.style.left = "";
      left.style.width = "";
    };

    const update = () => {
      if (window.matchMedia("(max-width: 1023px)").matches) {
        clear();
        return;
      }
      const sticky = 100;
      const sec = section.getBoundingClientRect();
      const slotBox = slot.getBoundingClientRect();
      const z = parseFloat(getComputedStyle(document.querySelector(".page")).zoom) || 1;
      const leftHVisual = left.offsetHeight * z;

      if (slotBox.top >= sticky) {
        clear();
        return;
      }
      if (sec.bottom <= sticky + leftHVisual) {
        left.classList.add("is-bottom");
        left.classList.remove("is-fixed");
        left.style.top = "";
        left.style.left = "";
        left.style.width = "";
        return;
      }
      left.classList.add("is-fixed");
      left.classList.remove("is-bottom");
      left.style.top = `${sticky}px`;
      left.style.left = `${slotBox.left}px`;
      left.style.width = `${slotBox.width}px`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clear();
    };
  }, []);
}

function FeaturesBlock() {
  const sectionRef = useRef(null);
  const slotRef = useRef(null);
  const leftRef = useRef(null);
  usePinLeft(sectionRef, slotRef, leftRef);

  return (
    <section className="h-features" ref={sectionRef}>
      <div className="h-features__layout">
        <div className="h-features__left-slot" ref={slotRef}>
          <div className="h-features__left" ref={leftRef}>
            <div className="h-features__head">
              <HomeLabel>Features</HomeLabel>
              <h2 className="h-home"><span>Our Exciting and</span><span className="em">Powerful Features</span></h2>
            </div>
            <div className="h-clover" aria-hidden="true">
              <div className="h-clover__art">
                <img src={img.hand} alt="" />
              </div>
            </div>
          </div>
        </div>
        <ul className="h-flist">
          {features.map(([title, tags]) => (
            <li key={title}>
              <h4>{title}</h4>
              <span className="h-tags"><span>{tags[0]}</span><i /><span>{tags[1]}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CasesBlock() {
  const sectionRef = useRef(null);
  const slotRef = useRef(null);
  const leftRef = useRef(null);
  usePinLeft(sectionRef, slotRef, leftRef);

  return (
    <section className="h-cases" ref={sectionRef}>
      <div className="h-cases__layout">
        <div className="h-cases__left-slot" ref={slotRef}>
          <div className="h-cases__left" ref={leftRef}>
            <div className="h-cases__head">
              <HomeLabel>Featured Project</HomeLabel>
              <h2 className="h-home"><span>Case Studies That</span><span className="em">Reflect Our Expertise</span></h2>
              <Cta to="/work">View All Case Studies</Cta>
            </div>
            <img className="h-cases__blob" src={img.blob} alt="" />
          </div>
        </div>
        <div className="h-cases__grid">
          {cases.map(([title, sub], index) => (
            <Link to="/work" className="h-case" key={title}>
              <img src={img.cases[index]} alt="" />
              <h3>{title}</h3>
              <p>{sub}</p>
              <span className="cta__circle"><img src={icon.arrow} alt="" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  ["Clean & Modern Design", ["Any Industry", "Professional Look"]],
  ["Truly Multi-Purpose", ["Business", "E-commerce"]],
  ["Fully Compatible", ["Latest Standards", "Brand Ready"]],
  ["Creative Design", ["Product Branding", "Event Promotion"]],
];

const offering = [
  ["Digital Experience", "Web Design & Development", "Clean, responsive websites built to perform—from landing pages to full-scale dynamic sites.", "web-design"],
  ["Creative Studio", "Graphic Design", "Logos, marketing materials and social creatives crafted to be visually appealing and purpose-driven.", "graphic-design"],
  ["Identity & Strategy", "Brand Design", "Complete visual language that captures your brand’s voice, values and vision.", "brand-design"],
  ["Digital Products", "Mobile App Development", "User-friendly mobile applications tailored to your business goals across iOS, Android and cross-platform.", "mobile-apps"],
  ["Content & Storytelling", "Video Editing", "Professional editing for brand promos, event highlights, reels and corporate presentations.", "video-editing"],
  ["Art & Motion", "Illustration & Animation", "Custom illustrations and motion graphics that communicate, engage and inspire.", "illustration-animation"],
  ["Growth & Performance", "Digital Marketing", "SEO, PPC, social and content strategies designed to attract, engage and convert.", "digital-marketing"],
  ["Online Infrastructure", "Domain & Hosting", "Reliable domains, secure hosting and the technical foundation your site needs.", "web-design"],
];

const tools = [
  { photo: img.skillPeople[0] },
  { logo: img.tools.figma, name: "Figma" },
  { logo: img.tools.xd, name: "Adobe XD" },
  { logo: img.tools.ps, name: "Photoshop" },
  { photo: img.skillPeople[1] },
  { logo: img.tools.sketch, name: "Skatch" },
  { photo: img.skillPeople[2] },
  { logo: img.tools.invision, name: "Invision" },
  { logo: img.tools.ai, name: "Illustrator" },
];

const bars = [
  ["UI / UX design", 70, "#c64ff8", "#000"],
  ["Apps Development", 80, "#fff", "#000"],
  ["Web Development", 90, "#5d5c5c", "#fff"],
  ["Apps Development", 100, "#000", "#fff"],
];

const cases = [
  ["Product Advertisement", "Graphic & Web Design"],
  ["UI/UX Design", "Web Design"],
  ["Digital Branding", "App Design"],
  ["Digital Painting", "Digital Art"],
];

const awards = [
  ["Awwwards Interior", "Excellence", "2025"],
  ["Creative Agencies", "Worldwide", "2022"],
  ["Awesome", "business models", "2019"],
];

const latest = [
  ["Website Design", "A Remodeling Website Built to Book More Jobs"],
  ["Corporate Website", "A Bold Corporate Site for an Electrical Partner"],
  ["Social Media", "Social Creatives for a Pet Treats Brand"],
];

function ServiceCard({ item, index }) {
  const [cat, title, text, slug] = item;
  return (
    <article className="h-scard">
      <div className="h-scard__media"><img src={img.serviceCards[index % 8]} alt="" /></div>
      <div className="h-scard__body">
        <span className="h-scard__cat">{cat}</span>
        <h3>{title}</h3>
        <hr />
        <p>{text}</p>
        <Link to={`/services/${slug}`} className="h-scard__more">
          Read More <span><img src={icon.cardArrow} alt="" /></span>
        </Link>
      </div>
    </article>
  );
}

const testimonials = [
  {
    text: "Our systems were outdated and slowing us down. Their team came in with a clear roadmap, modernized our infrastructure and provided ongoing support that's second to none that a reader will be distracted",
    name: "Annette Black",
    role: "Marketing Director,",
    photo: img.client,
  },
  {
    text: quotes[1].text,
    name: quotes[1].name,
    role: `${quotes[1].role},`,
    photo: img.avatars[1] || img.client,
  },
];

function TestimonialsBlock() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];
  const total = testimonials.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="h-testi">
      <div className="h-testi__panel" style={{ backgroundImage: `url(${img.testiBg})` }}>
        <div className="h-testi__mark"><img src={img.quote} alt="" /></div>
        <div className="h-testi__copy">
          <HomeLabel>Our Testimonials</HomeLabel>
          <h2 className="h-home">What clients say <span className="em" style={{ display: "inline" }}>about us.</span></h2>
          <blockquote key={index}>“{active.text}</blockquote>
          <div className="h-testi__who">
            <img src={active.photo} alt="" />
            <div>
              <strong>{active.name}</strong>
              <span>{active.role}</span>
            </div>
            <div className="h-testi__nav">
              <button type="button" className="h-testi__nav-btn h-testi__nav-btn--prev" aria-label="Previous testimonial" onClick={prev}>
                <img src={img.testiPrev} alt="" />
              </button>
              <button type="button" className="h-testi__nav-btn h-testi__nav-btn--next" aria-label="Next testimonial" onClick={next}>
                <img src={img.testiNext} alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesCarousel() {
  const scrollerRef = useRef(null);
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !isMobile) return;

    const onScroll = () => {
      const cards = [...el.querySelectorAll(".h-scard")];
      if (!cards.length) return;
      const left = el.scrollLeft;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - left);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best % offering.length);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  const goTo = (index) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelectorAll(".h-scard")[index];
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const items = isMobile ? offering : [...offering, ...offering];

  return (
    <>
      <div className="h-carousel" ref={scrollerRef}>
        <div className="h-carousel__track">
          {items.map((item, index) => (
            <ServiceCard key={`${item[3]}-${index}`} item={item} index={index} />
          ))}
        </div>
      </div>
      <div className="h-carousel__dots" aria-label="Service slides">
        {offering.map((item, index) => (
          <button
            key={item[3] + index}
            type="button"
            className={index === active ? "is-active" : undefined}
            aria-label={`Go to ${item[1]}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </>
  );
}

export default function Home() {
  return (
    <div className="home">
      {/* 1 — Hero */}
      <section className="h-hero">
        <div className="h-grid" aria-hidden="true">
          <i style={{ left: 0 }}><b style={{ top: 646 }} /></i>
          <i style={{ left: 640 }} />
          <i style={{ left: 1279 }}><b style={{ top: 745 }} /></i>
          <i style={{ left: 1919 }}><b style={{ top: 146 }} /></i>
        </div>
        <img className="h-spark" src={img.heroSpark} alt="" />
        <h1 className="sr">Creative Digital Agency</h1>
        <p className="h-title" aria-hidden="true">Creative</p>
        <div className="h-heroline" aria-hidden="true">
          <span className="h-pill">Digital</span>
          <span className="h-agency grad-text">Agency</span>
        </div>
        <p className="h-lead">
          At Cybix Lab, we offer a full range of digital services including website design, mobile app development, branding, graphic design, and video editing.
        </p>
        <Cta to="/about">Discover More</Cta>
        <img className="h-ring" src={img.heroRing} alt="" />
        <div className="h-photo"><img src={img.heroPhoto} alt="Cybix Lab team at work" /></div>
        <div className="h-rating">
          <img className="shape" src={decor.ratingCard} alt="" />
          <span className="h-rating__score">4.8</span>
          <span className="h-rating__stars">
            {[0, 1, 2, 3, 4].map((n) => <img key={n} src={icon.ratingStar} alt="" />)}
          </span>
          <span className="h-rating__note">Based on 2k Reviews</span>
          <span className="h-rating__faces">
            {img.avatars.map((src) => <img key={src} src={src} alt="" />)}
            <span>+</span>
          </span>
        </div>
      </section>
      <Marquee tall />

      {/* 2 — Who we are */}
      <section className="h-who" id="who">
        <img className="h-who__swirl" src={img.swirl} alt="" />
        <img className="h-who__ribbon" src={img.whoRibbon} alt="" />
        <img className="h-who__glow" src={img.whoGlow} alt="" />
        <img className="h-who__big" src={img.teamOffice} alt="" />
        <img className="h-who__small" src={img.teamTable} alt="" />
        <div className="h-who__badge">
          <img src={decor.badge25} alt="" />
          <b>25</b>
        </div>
        <div className="h-who__copy">
          <HomeLabel>Who We Are</HomeLabel>
          <h2 className="h-home">
            <span>Redefining The World For <span className="em" style={{ display: "inline" }}>A</span></span>
            <span className="em">Better Tomorrow</span>
          </h2>
          <p className="p-home">
            At Cybix Lab, we blend creativity, technology, and strategy to deliver tailored digital solutions. From website and mobile app development to logo design and video editing, we prioritize clean code, impactful visuals, and user-first experiences.
          </p>
          <div className="h-quote">
            <p className="h-quote__inner">
              Trusted for quality, affordability, and fast turnaround, Cybix Lab turns ideas into scalable, stunning results—on time and on budget.
            </p>
            <span className="h-quote__bar" />
          </div>
          <Cta to="/about">Discover More</Cta>
        </div>
      </section>

      {/* 3 — Features: left pinned, right moves with page scroll */}
      <FeaturesBlock />

      {/* 4 — Services carousel */}
      <section className="h-services">
        <img className="h-services__lines" src={img.servicesLines} alt="" />
        <img className="h-services__glow" src={img.servicesGlow} alt="" />
        <div className="h-services__head">
          <HomeLabel center>Our Service</HomeLabel>
          <h2 className="h-home">
            <span>What We are Offering to <span className="em" style={{ display: "inline" }}>Our</span></span>
            <span className="em">Potential Client</span>
          </h2>
        </div>
        <ServicesCarousel />
      </section>

      {/* 5 — Skills */}
      <section className="h-skills">
        <img className="h-skills__glow h-skills__glow--l" src={img.skillGlowL} alt="" />
        <img className="h-skills__glow h-skills__glow--r" src={img.skillGlowR} alt="" />
        <div className="h-tools">
          {tools.map((tool, index) => (
            <div className="h-tool" key={index}>
              {tool.photo ? (
                <img className="photo" src={tool.photo} alt="" />
              ) : (
                <>
                  <img className="logo" src={tool.logo} alt="" />
                  <span>{tool.name}</span>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="h-skills__panel">
          <HomeLabel>Our skill</HomeLabel>
          <h2 className="h-home"><span>Innovating</span><span className="em">Through Expertise</span></h2>
          <div className="h-bars">
            {bars.map(([name, pct, bg, color], index) => (
              <div
                className="h-bar"
                key={index}
                style={{
                  top: index * 101,
                  width: `${Math.round(563 + (pct - 70) * (241 / 30))}px`,
                  ["--bar-pct"]: `${pct}%`,
                  background: bg,
                  color,
                }}
              >
                <span>{name}</span>
                <b>{pct}%</b>
              </div>
            ))}
          </div>
        </div>
        <img className="h-skills__torus" src={img.torus} alt="" />
      </section>

      {/* 6 — Case studies: left pinned, cards move with page scroll */}
      <CasesBlock />

      {/* 7 — Smart solutions bento */}
      <section className="h-why">
        <div className="h-why__glow" />
        <div className="h-why__head">
          <p className="label"><img src={icon.star} alt="" />WHY CHOOSE US</p>
          <h2>Smart Solutions for<br /><span className="em">Modern Brands</span></h2>
        </div>
        <article className="h-bento" style={{ left: 116, top: 424, width: 1115, height: 600 }}>
          <h3>Custom Design<br />&amp; Branding</h3>
          <img src={img.bento.head} alt="" style={{ left: 581, top: 50, width: 511, height: 550 }} />
          <hr />
          <p>No templates. Every design is made to fit your brand, your audience and your goals, with a complete visual language behind it.</p>
        </article>
        <article className="h-bento" style={{ left: 1261, top: 424, width: 543, height: 600 }}>
          <h3>Responsive &amp;<br />Fully Tested</h3>
          <img src={img.bento.atom} alt="" style={{ left: 55, top: 228, width: 434, height: 358 }} />
        </article>
        {[
          ["On-Time", "Delivery", img.bento.clock, 116],
          ["Data-Driven", "Marketing Strategy", img.bento.sphere, 689],
          ["Scalable Solutions", "for Growth", img.bento.bulb, 1262],
        ].map(([a, b, src, left]) => (
          <article className="h-bento" key={a} style={{ left, top: 1054, width: 543, height: 600 }}>
            <h3>{a}<br />{b}</h3>
            <img src={src} alt="" style={{ left: 60, top: 217, width: 423, height: 423 }} />
          </article>
        ))}
      </section>

      {/* 8 — Awards */}
      <section className="h-awards">
        <img className="h-awards__wreath" src={decor.wreath} alt="" />
        <div className="h-awards__list">
          {awards.map(([a, b, year], index) => (
            <article className="h-award" key={year} style={{ top: [0, 538, 1075][index], height: index === 2 ? 505 : 512 }}>
              <span className="h-award__num"><b>0{index + 1}</b></span>
              <img className="h-award__badge" src={img.awardBadge} alt="" />
              <h3>{a}<br />{b}</h3>
              <span className="h-award__rule" />
              <time>{year}</time>
            </article>
          ))}
        </div>
        <div className="h-awards__copy">
          <HomeLabel>Award Wining Company</HomeLabel>
          <h2 className="h-home"><span>Innovation for business</span><span className="em">Growth with Cybix Lab</span></h2>
          <p className="p-home">Our goal is to deliver clean, modern, and user-friendly solutions that help businesses grow and stand out online.</p>
          <p className="h-awards__num">25+</p>
          <p className="h-awards__note">Years In Providing Digital Service</p>
        </div>
        <img className="h-awards__photo" src={img.neonOffice} alt="" />
      </section>

      {/* 9 — Testimonials */}
      <TestimonialsBlock />

      {/* 10 — Latest work */}
      <section className="h-latest">
        <img className="h-latest__bg" src={img.latestBg} alt="" style={{ top: 111 }} />
        <img className="h-latest__waves" src={decor.waveLines} alt="" />
        <img className="h-latest__glow" src={img.latestGlow} alt="" />
        <div className="h-latest__head">
          <div>
            <p className="label"><img src={icon.star} alt="" />WHO WE ARE</p>
            <h2>Fresh From The Studio<br /><span className="h-studio">Ideas Made Real</span></h2>
          </div>
          <Cta to="/work">View All Work</Cta>
        </div>
        <div className="h-works">
          {latest.map(([tag, title], index) => (
            <span key={title} style={{ display: "contents" }}>
              {index > 0 && <i />}
              <Link to="/work" className={`h-work${index === 1 ? " h-work--mid" : ""}`}>
                <img src={img.latest[index]} alt="" />
                <div className="h-work__meta"><span>{tag}</span><span>Featured project</span></div>
                <h3>{title}</h3>
                <b>View Project</b>
              </Link>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
