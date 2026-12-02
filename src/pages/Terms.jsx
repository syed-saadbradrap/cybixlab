import { Link } from "react-router-dom";
import { contact } from "../data";
import { PageHero } from "../components/Bits";

export default function Terms() {
  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Terms & Condition"]]}
        title={["Terms &", "Condition."]}
        label="WHO WE ARE"
        text="The working agreement behind every Cybix Lab project — clear expectations before design begins."
      />
      <section className="sec">
        <div className="prose">
          <h2>Working together</h2>
          <p>
            When you start a project with Cybix Lab, we agree the scope, timeline, deliverables and fees in writing before design work begins. That written brief is the shared reference for both teams.
          </p>
          <h2>Feedback and revisions</h2>
          <p>
            Review points are built into the process so feedback is useful and timely. Additional rounds or scope changes outside the agreed brief may affect timeline and fees, and we will confirm those with you first.
          </p>
          <h2>Ownership</h2>
          <p>
            Once the project is complete and payment is settled, you receive the agreed final assets for your business use. Source files and working materials are included when they are part of the agreed deliverables.
          </p>
          <h2>Questions</h2>
          <p>
            Questions about these terms can go to <a href={`mailto:${contact.email}`} style={{ color: "#c64ff8" }}>{contact.email}</a>, or through the <Link to="/contact" style={{ color: "#c64ff8" }}>contact page</Link>. You can also read our <Link to="/privacy" style={{ color: "#c64ff8" }}>Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
