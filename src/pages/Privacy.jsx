import { Link } from "react-router-dom";
import { contact } from "../data";
import { PageHero } from "../components/Bits";

export default function Privacy() {
  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Privacy Policy"]]}
        title={["Privacy &", "Terms."]}
        label="WHO WE ARE"
        text="How Cybix Lab handles the details you share with us, and the terms we agree before a project begins."
      />
      <section className="sec">
        <div className="prose">
          <h2>Your information</h2>
          <p>
            Cybix Lab uses the details you send through the inquiry form and newsletter only to reply and to share studio notes you asked for. We do not sell that information.
          </p>
          <h2>Working together</h2>
          <p>
            Project conversations stay between your team and ours. If a collaboration starts, the working terms, timeline and deliverables are agreed in writing before design begins.
          </p>
          <h2>Questions</h2>
          <p>
            Questions about either of these notes can go to <a href={`mailto:${contact.email}`} style={{ color: "#c64ff8" }}>{contact.email}</a>, or through the <Link to="/contact" style={{ color: "#c64ff8" }}>contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
