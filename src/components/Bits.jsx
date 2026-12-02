import { useState } from "react";
import { Link } from "react-router-dom";
import { icon } from "../assets";

export function Label({ children, center, home }) {
  const cls = ["label", center && "label--center", home && "label--home"].filter(Boolean).join(" ");
  return (
    <p className={cls}>
      <img src={home ? icon.labelSpark : icon.star} alt="" />
      {children}
    </p>
  );
}

export function Heading({ lines, center, as: Tag = "h2" }) {
  return (
    <Tag className={`heading${center ? " heading--center" : ""}`}>
      <span>{lines[0]}</span>
      <span className="em">{lines[1]}</span>
    </Tag>
  );
}

export function Cta({ to = "/contact", children = "Discover More" }) {
  return (
    <Link to={to} className="cta">
      <span className="cta__pill">{children}</span>
      <span className="cta__circle"><img src={icon.arrow} alt="" /></span>
    </Link>
  );
}

export function CircleArrow() {
  return (
    <span className="circle-btn circle-btn--asset">
      <img src={icon.readArticle} alt="" />
    </span>
  );
}

const ribbonItems = ["Web Design", "Project & Product Consulting", "Mobile App Development", "Development"];

export function Marquee({ tall }) {
  const row = [...ribbonItems, ...ribbonItems];
  return (
    <div className={`ribbon${tall ? " ribbon--tall" : ""}`} aria-hidden="true">
      <div className="ribbon__track">
        {[...row, ...row].map((item, index) => (
          <span className="ribbon__item" key={index}>
            <img src={icon.marqueeStar} alt="" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map(([label, to], index) => (
        <span key={label} style={{ display: "contents" }}>
          {index > 0 && <i>↗</i>}
          {to ? <Link to={to}>{label}</Link> : <b>{label}</b>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ crumbs, title, label, text }) {
  return (
    <section className="phero">
      <Crumbs items={crumbs} />
      <div className="phero__row">
        <h1 className="phero__title">
          <span>{title[0]}</span>
          <span className="grad-text">{title[1]}</span>
        </h1>
        <div className="phero__aside">
          <Label>{label}</Label>
          <p className="desc">{text}</p>
        </div>
      </div>
    </section>
  );
}

export function ProcessCard({ step, title, text, large, black }) {
  const cls = ["pcard", large && "pcard--lg", black && "pcard--black"].filter(Boolean).join(" ");
  return (
    <article className={cls}>
      <div className="pcard__head">
        <span className="pcard__step">Step 0{step}<i>✦</i></span>
        {!large && (
          <Link to="/services/brand-design" className="pcard__explore">
            Explore
            <span><img src={icon.chevronDown} alt="" style={{ transform: "rotate(-90deg)" }} /></span>
          </Link>
        )}
      </div>
      <h3>{title}</h3>
      <hr />
      <p>{text}</p>
    </article>
  );
}

export function InfoCard({ img, title, text, detail }) {
  return (
    <article className="info-card">
      {img && <img src={img} alt="" />}
      <h3>{title}</h3>
      <p>{text}</p>
      {detail && <small>{detail}</small>}
    </article>
  );
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], index) => {
        const isOpen = open === index;
        return (
          <div className={`faq__item${isOpen ? " is-open" : ""}`} key={q}>
            <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : index)} aria-expanded={isOpen}>
              <em>0{index + 1}</em>
              <span>{q}</span>
              <i>{isOpen ? "−" : "+"}</i>
            </button>
            {isOpen && <p className="faq__a">{a}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function Conversation({ lines, text, cta = "Let's Talk" }) {
  return (
    <section className="converse">
      <div className="converse__text">
        <Heading lines={lines} />
        <p className="desc" style={{ maxWidth: 920 }}>{text}</p>
      </div>
      <Cta>{cta}</Cta>
    </section>
  );
}
