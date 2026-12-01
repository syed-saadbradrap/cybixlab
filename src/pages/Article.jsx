import { Link, useParams } from "react-router-dom";
import { img } from "../assets";
import { CircleArrow, Conversation, Crumbs, Heading, Label } from "../components/Bits";
import { articles } from "../data";

const thumbFor = (slug) => {
  const index = articles.findIndex((a) => a.slug === slug);
  return index <= 0 ? img.blogFeatured : img.blogThumbs[(index - 1) % img.blogThumbs.length];
};

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug) || articles[0];
  const more = articles.filter((item) => item.slug !== article.slug && !item.featured).slice(0, 3);

  return (
    <>
      <section className="phero article-hero">
        <Crumbs items={[["Home", "/"], ["Blogs", "/blogs"], [article.category]]} />
        <div className="prose article-hero__prose">
          <Label>{`${article.category} / ${article.minutes} min read`}</Label>
          <h1 className="heading article-hero__title">{article.title}</h1>
          <p className="desc article-hero__excerpt">{article.excerpt}</p>
        </div>
      </section>

      <section className="sec article-body">
        <img className="article-img" src={thumbFor(article.slug)} alt="" />
        <div className="prose article-body__prose">
          <p>
            Cybix Lab starts every piece of work with the same question: what should this make easier? A logo, a website, a campaign or a product only earns its place when someone can tell what to do next.
          </p>
          <p>
            {article.excerpt} The useful work is rarely the first visual. It is the decision underneath it: who it is for, what it has to say, and which details can stay quiet.
          </p>
          <h2>Direction before decoration</h2>
          <p>
            We keep reviews short and the language plain. Clients see the direction before the decoration, so feedback is about the idea, not a preference for a colour that arrived too early.
          </p>
          <p>
            If this is close to something you are working on, bring the unfinished version. You do not need a polished brief to start the conversation.
          </p>
        </div>
      </section>

      <section className="library" style={{ paddingTop: 0 }}>
        <div className="intro">
          <Label>WHO WE ARE</Label>
          <Heading lines={["More from the studio.", "Keep reading."]} />
        </div>
        <div className="articles">
          {more.map((item) => (
            <article className="acard" key={item.slug}>
              <Link to={`/blogs/${item.slug}`} className="acard__preview">
                <img src={thumbFor(item.slug)} alt="" />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.excerpt}</span>
                </div>
              </Link>
              <Link to={`/blogs/${item.slug}`} className="acard__meta">
                <div>
                  <strong>{item.category}</strong>
                  <span>{item.minutes} min read</span>
                </div>
                <CircleArrow />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Conversation
        lines={["Inspired by an idea?", "Let’s make it real."]}
        text="Bring your next brand, website or digital experience into the conversation."
      />
    </>
  );
}
