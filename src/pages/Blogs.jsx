import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { img } from "../assets";
import { CircleArrow, Conversation, Cta, Heading, Label, PageHero } from "../components/Bits";
import { articles } from "../data";

const filters = ["All articles", "Brand Design", "Web Design", "Mobile Apps", "Digital Marketing", "Graphic Design", "Illustration & Animation"];

const library = [
  ["clearer-journey", "A clearer journey from first click to next step", "How hierarchy, navigation and content work together on a purposeful website.", "Web Design", 6],
  ["identity-beyond-logo", "Building a visual identity beyond the logo", "Colour, typography and imagery: the foundations of a connected brand system.", "Brand Design", 5],
  ["app-experiences", "Designing app experiences around real people", "Start with user needs, then shape the screens, flows and small details.", "Mobile Apps", 7],
  ["content-direction", "Give your content a direction, not just a calendar", "Connect your message, your audience and the channels where they meet.", "Digital Marketing", 5],
  ["visual-hierarchy", "Why visual hierarchy makes the message stronger", "A practical look at scale, contrast and space in everyday communication.", "Graphic Design", 4],
  ["more-than-a-still", "When an idea needs more than a static image", "Choosing illustration and motion with a clear role in the experience.", "Illustration & Animation", 6],
].map(([slug, title, excerpt, category, minutes], index) => ({ slug, title, excerpt, category, minutes, thumb: img.blogThumbs[index] }));

export default function Blogs() {
  const [filter, setFilter] = useState(filters[0]);
  const [query, setQuery] = useState("");
  const featured = articles.find((a) => a.featured) || articles[0];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return library.filter(
      (a) =>
        (filter === filters[0] || a.category === filter) &&
        (!q || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q))
    );
  }, [filter, query]);

  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Blogs"]]}
        title={["From the", "Studio."]}
        label="WHO WE ARE"
        text="Thoughts, practical guides and fresh perspectives on building brands and digital experiences with purpose."
      />

      <section className="featured">
        <Label>WHO WE ARE</Label>
        <article className="featured__card">
          <img src={img.blogFeatured} alt="" />
          <div>
            <small>BRAND DESIGN   /   8 MIN READ</small>
            <h2>{featured.title}</h2>
            <p className="desc">
              Before the colours and the logo, there’s a purpose. Explore how strategy gives visual identity a direction that lasts beyond the first impression.
            </p>
            <div style={{ paddingTop: 8 }}><Cta to={`/blogs/${featured.slug}`}>Read The Story</Cta></div>
          </div>
        </article>
      </section>

      <section className="library">
        <div className="library__head">
          <div className="intro">
            <Label>WHO WE ARE</Label>
            <Heading lines={["Fresh perspectives.", "Useful ideas."]} />
          </div>
          <label className="library__search">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" aria-label="Search articles" />
            <span>⌕</span>
          </label>
        </div>
        <div className="filters" role="tablist">
          {filters.map((f) => (
            <button key={f} className={f === filter ? "is-active" : undefined} onClick={() => setFilter(f)} role="tab" aria-selected={f === filter}>
              {f}
            </button>
          ))}
        </div>
        <div className="articles">
          {visible.map((a) => (
            <article className="acard" key={a.slug}>
              <Link to={`/blogs/${a.slug}`} className="acard__preview">
                <img src={a.thumb} alt="" />
                <div>
                  <strong>{a.title}</strong>
                  <span>{a.excerpt}</span>
                </div>
              </Link>
              <Link to={`/blogs/${a.slug}`} className="acard__meta">
                <div>
                  <strong>{a.category}</strong>
                  <span>{a.minutes} min read</span>
                </div>
                <CircleArrow />
              </Link>
            </article>
          ))}
        </div>
        {visible.length === 0 && <p className="desc">No articles match that search yet.</p>}
        <p className="note-center" style={{ fontSize: 20 }}>Ideas across brand, design and technology. Explore a topic that speaks to your next project.</p>
      </section>

      <Conversation
        lines={["Inspired by an idea?", "Let’s make it real."]}
        text="Bring your next brand, website or digital experience into the conversation."
      />
    </>
  );
}
