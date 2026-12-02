import { Link } from "react-router-dom";
import { contact } from "../data";
import { PageHero } from "../components/Bits";

export default function Privacy() {
  return (
    <>
      <PageHero
        crumbs={[["Home", "/"], ["Privacy Policy"]]}
        title={["Privacy", "Policy."]}
        label="WHO WE ARE"
        text="How Cybix Lab handles the details you share with us — clearly, and only for the reason you sent them."
      />
      <section className="sec">
        <div className="prose">
          <h2>Your information</h2>
          <p>
            Cybix Lab uses the details you send through the inquiry form and newsletter only to reply and to share studio notes you asked for. We do not sell that information.
          </p>
          <h2>Project conversations</h2>
          <p>
            Project conversations stay between your team and ours. Materials you share for a brief or review are used only to deliver the work we have agreed.
          </p>
          <h2>Questions</h2>
          <p>
            Questions about this policy can go to <a href={`mailto:${contact.email}`} style={{ color: "#c64ff8" }}>{contact.email}</a>, or through the <Link to="/contact" style={{ color: "#c64ff8" }}>contact page</Link>. You can also read our <Link to="/terms" style={{ color: "#c64ff8" }}>Terms &amp; Condition</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
