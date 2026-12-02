import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { icon, img } from "../assets";
import { articles, contact, digitalServices, motionServices, nav, projects, services } from "../data";

const searchIndex = [
  ...nav.filter((item) => !item.mega).map((item) => ({
    title: item.label,
    blurb: "Page",
    to: item.to,
    group: "Pages",
  })),
  ...services.map((s) => ({
    title: s.title,
    blurb: s.line || s.group || "Service",
    to: `/services/${s.slug}`,
    group: "Services",
  })),
  ...articles.map((a) => ({
    title: a.title,
    blurb: a.category || "Article",
    to: `/blogs/${a.slug}`,
    group: "Articles",
  })),
  ...projects.map((p) => ({
    title: p.title,
    blurb: p.tag || "Work",
    to: "/work",
    group: "Work",
  })),
  { title: "Contact Us", blurb: "Start a project", to: "/contact", group: "Pages" },
];

function SearchPopup({ open, onClose, initialQuery = "" }) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    if (!open) return;
    setQuery(initialQuery);
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(id);
  }, [open, initialQuery]);

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return searchIndex.filter((item) =>
      `${item.title} ${item.blurb} ${item.group}`.toLowerCase().includes(q),
    ).slice(0, 12);
  }, [q]);

  if (!open) return null;

  return (
    <div className="search-pop" role="dialog" aria-modal="true" aria-label="Search Cybix Lab">
      <button type="button" className="search-pop__scrim" aria-label="Close search" onClick={onClose} />
      <div className="search-pop__panel">
        <div className="search-pop__bar">
          <img src={icon.searchAlt} alt="" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, services, articles…"
            aria-label="Search Cybix Lab"
          />
          <button type="button" className="search-pop__close" onClick={onClose} aria-label="Close">
            <img src={icon.x} alt="" />
          </button>
        </div>
        {q ? (
          <div className="search-pop__results">
            {results.length === 0 ? (
              <p className="search-pop__empty">No matches for “{query.trim()}”.</p>
            ) : (
              results.map((item) => (
                <Link key={`${item.group}-${item.to}-${item.title}`} to={item.to} className="search-pop__item" onClick={onClose}>
                  <span className="search-pop__group">{item.group}</span>
                  <strong>{item.title}</strong>
                  <small>{item.blurb}</small>
                </Link>
              ))
            )}
          </div>
        ) : (
          <p className="search-pop__hint">Start typing to see suggestions</p>
        )}
      </div>
    </div>
  );
}

function ServiceRow({ service, active, onNavigate }) {
  const svcIcon = icon.svc[service.slug] || icon.glyphWeb;
  return (
    <Link to={`/services/${service.slug}`} className={`svc-row${active ? " is-active" : ""}`} onClick={onNavigate}>
      <span className="svc-row__icon"><img src={svcIcon} alt="" /></span>
      <span className="svc-row__text">
        {service.title}
        <small>{service.line}</small>
      </span>
      <span className="svc-row__arrow"><img src={icon.svcArrow} alt="" /></span>
    </Link>
  );
}

function MegaMenu({ activeSlug, onClose }) {
  return (
    <div className="mega" onMouseLeave={onClose}>
      <div className="mega__box">
        <div className="mega__top">
          <p className="label"><img src={icon.star} alt="" />WHO WE ARE</p>
          <button className="mega__close" onClick={onClose}>Close <img src={icon.x} alt="" /></button>
        </div>
        <div className="mega__grid">
          <div className="mega__intro">
            <h3>Creative thinking.<br /><span className="em">Connected solutions.</span></h3>
            <p>From the first idea to the final detail. Find the right direction for your brand.</p>
            <img src={img.brandKnot} alt="" />
          </div>
          <div className="mega__col">
            <p className="mega__group">Design &amp; Motion</p>
            {motionServices.map((s) => (
              <ServiceRow key={s.slug} service={s} active={s.slug === activeSlug} onNavigate={onClose} />
            ))}
          </div>
          <div className="mega__col">
            <p className="mega__group">Digital Experiences</p>
            {digitalServices.map((s) => (
              <ServiceRow key={s.slug} service={s} active={s.slug === activeSlug} onNavigate={onClose} />
            ))}
            <Link to="/contact" className="mega__ask" onClick={onClose}>
              <div>
                <strong>Not sure where to start?</strong>
                <span>Let’s talk about your project</span>
              </div>
              <img src={icon.svcArrow} alt="" />
            </Link>
          </div>
        </div>
        <div className="mega__foot">
          <span>IDEAS. DESIGN. TECHNOLOGY.</span>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
        </div>
      </div>
    </div>
  );
}

function Drawer({ open, onClose, activeSlug, onOpenSearch }) {
  const [servicesOpen, setServicesOpen] = useState(true);
  const { pathname } = useLocation();
  const main = nav.filter((item) => !["Process", "Blogs", "Contact Us"].includes(item.label));
  const more = nav.filter((item) => ["Process", "Blogs", "Contact Us"].includes(item.label));
  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      <div className={`drawer-scrim${open ? " is-open" : ""}`} onClick={onClose} />
      <aside className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="drawer__head">
          <Link to="/" onClick={onClose}><img className="logo" src={icon.logo} alt="Cybix Lab" /></Link>
          <button className="drawer__close" onClick={onClose}>Close <span><img src={icon.x} alt="" /></span></button>
        </div>
        <div className="drawer__body">
          <button
            type="button"
            className="drawer__search"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
          >
            <span>Search Cybix Lab</span>
            <img src={icon.searchAlt} alt="" />
          </button>
          <nav>
            {main.map((item) =>
              item.mega ? (
                <div key={item.label}>
                  <button
                    className={`drawer__link is-active${servicesOpen ? " is-open" : ""}`}
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                  >
                    Services <img src={icon.chevronUp} alt="" />
                  </button>
                  {servicesOpen && (
                    <div className="drawer__sub">
                      <p className="drawer__group">Design &amp; Motion</p>
                      {motionServices.map((s) => (
                        <ServiceRow key={s.slug} service={s} active={s.slug === activeSlug} onNavigate={onClose} />
                      ))}
                      <p className="drawer__group">Digital Experiences</p>
                      {digitalServices.map((s) => (
                        <ServiceRow key={s.slug} service={s} active={s.slug === activeSlug} onNavigate={onClose} />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} to={item.to} className={`drawer__link${isActive(item.to) ? " is-active" : ""}`} onClick={onClose}>
                  {item.label}
                </Link>
              )
            )}
          </nav>
          <nav className="drawer__more">
            {more.map((item) => (
              <Link key={item.label} to={item.to} className={`drawer__link${isActive(item.to) ? " is-active" : ""}`} onClick={onClose}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="drawer__actions">
            <Link to="/contact" className="drawer__talk" onClick={onClose}>Let's Talk</Link>
            <a className="drawer__mail" href={`mailto:${contact.email}`}>
              {contact.email} <img src={icon.svcArrow} alt="" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches,
  );
  const overlay = pathname === "/";
  const activeSlug = pathname.startsWith("/services/") ? pathname.split("/")[2] : "";

  useEffect(() => {
    setMega(false);
    setDrawer(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setIsDesktop(mq.matches);
      if (mq.matches) setDrawer(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMega(false);
        setDrawer(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer || searchOpen ? "hidden" : "";
  }, [drawer, searchOpen]);

  return (
    <>
      <header className={`header${overlay ? " header--overlay" : ""}${scrolled ? " is-scrolled" : ""}`}>
        <Link to="/" className="header__logo" aria-label="Cybix Lab home">
          <img src={icon.logo} alt="Cybix Lab" />
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((item) =>
            item.mega ? (
              <button
                key={item.label}
                className={`nav__link${pathname.startsWith("/services") ? " is-active" : ""}${mega ? " is-open" : ""}`}
                onClick={() => setMega((v) => !v)}
                onMouseEnter={() => setMega(true)}
                aria-expanded={mega}
              >
                {item.label} <img src={icon.chevronUp} alt="" />
              </button>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setMega(false)}
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>
        <div className="header__actions">
          <button type="button" className="header__search" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <img src={icon.search} alt="" />
          </button>
          <Link to="/contact" className="header__talk">Let's Talk</Link>
          {!isDesktop && (
            <button type="button" className="header__menu" onClick={() => setDrawer(true)} aria-label="Open menu">
              <img src={icon.menu} alt="" />
            </button>
          )}
        </div>
        {mega && <MegaMenu activeSlug={activeSlug} onClose={() => setMega(false)} />}
      </header>
      {!overlay && <div className="header-spacer" aria-hidden="true" />}
      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        activeSlug={activeSlug}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <SearchPopup open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
