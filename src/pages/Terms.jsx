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
        text="Refund, revision, delivery and service terms for every Cybix Lab project."
      />
      <section className="sec">
        <div className="prose">
          <h2>Refund Policy</h2>
          <p>The Cybixlab refund policy will be void if:</p>
          <ul>
            <li>You have chosen an all-in-one package.</li>
            <li>The primary design concept has been approved.</li>
            <li>You have demanded revisions.</li>
            <li>The cancellation has been made due to reasons non-related to the company or our policies.</li>
            <li>The company has not been contacted for more than 2 weeks of the project.</li>
            <li>The company’s policies, or policy, have been violated.</li>
            <li>Other company or designer apart from us has been approached for the same project.</li>
            <li>The creative brief is lacking in the required information.</li>
            <li>A complete design change has been demanded.</li>
            <li>The claim has crossed the given ‘request for refund’ time.</li>
            <li>The business is closing or changing its name or business.</li>
            <li>Reasons such as ‘change of mind’, ‘disagreement with partner’, or other reasons that do not pertain to the service will not be subject to refund under any circumstances.</li>
            <li>If a client subscribes to a service bundle and happens to be dissatisfied with a particular service, the refund will only apply to that particular service and not the entire bundle.</li>
            <li>No refund can be claimed/processed once the final files have been delivered following your request.</li>
            <li>Refunds and revisions explicitly do not apply to items offered free.</li>
            <li>The client will not be entitled to any refunds after 30 days from the date of purchase.</li>
            <li>Services including but not limited to Social Media, SEO, Domain Registration, and Web Hosting are not entitled to a refund under any circumstances.</li>
            <li>In the case of websites, refunds will not be entertained once the client has approved the design and the website is sent for development.</li>
          </ul>
          <p className="prose__note">
            Note: Cybixlab holds all rights to reject any project or cancel the contract whenever deemed necessary. After the refund, you will not have any rights to use the designs for any purpose; they will be the sole property of Cybixlab. The company will be the rightful owner of the designs.
          </p>

          <h2>How To Claim Your Refund</h2>
          <p>To ensure that your refund request is processed effectively and approved, please make sure that you meet the following requirements.</p>
          <p>Specify your concern and claim your refund through any of the following three modes:</p>
          <ul>
            <li>Phone: {contact.whatsapp}</li>
            <li>Live Chat</li>
            <li>Email: <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
          <p>
            We will try to resolve your query and concern in light of our revision policy immediately or else will email you a refund request approval from our refund department.
          </p>
          <p>
            After the refund, the rights to your design would be transferred to Cybixlab, and you would not legally be allowed to display any version of the design sent by the company.
          </p>
          <ul>
            <li>
              Since the rights to design would now be transferred to Cybixlab, you concur that you will have no right (immediate or indirect) to use any reaction, content, work item, or media, nor will you have any ownership interest for or to the same.
            </li>
            <li>
              Working in collaboration with Government Copyright Agencies, Cybixlab would share Copyright Acquisition data for the refunded outlines that would restrict the re-utilization of the designs as original designs in the future.
            </li>
          </ul>
          <p>
            If you have any questions or concerns about our Refund Policy, please contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>

          <h2>My Account</h2>
          <p>
            The “My Account” area is a convenient way to communicate. It is your sole responsibility to check the account section for all questions, queries, concerns, and any other instructions for the designer. Failure to actively check the “My Account” section may hinder your refund process. If you are unsure of how to use the “My Account” area, please contact customer support at any time for prompt assistance.
          </p>

          <h2>Quality Assurance Policy</h2>
          <p>
            To ensure complete satisfaction, our designers strictly follow the client’s specifications provided in the order form. All designs are crafted after thorough research to ensure quality and uniqueness.
          </p>

          <h2>100% Satisfaction Guarantee</h2>
          <p>
            We revamp the requested design and continue revising it until you are 100% satisfied (depending upon your package).
          </p>

          <h2>Domain and Hosting</h2>
          <p>Domain and Hosting are provided free of cost with packages, where applicable.</p>
          <p>
            All the email accounts assigned with the website package can be configured on third-party email software such as Outlook.
          </p>
          <p>
            If you wish to opt out of hosting the website with us, you will not be provided email accounts.
          </p>

          <h2>Ownership Rights &amp; Copyright</h2>
          <p>
            If you are not the owner of the logo or have no copyright, you should ask your designer or the company that designed your logo to transfer ownership and copyright certification to you.
          </p>

          <h2>Delivery Policy</h2>
          <p>
            All design order files are delivered to “My Account” as per the date specified on the “Order Confirmation.” An email is also sent to inform the client about their design order delivery. All policies pertaining to revision &amp; refund are subject to the date and time of design order delivery.
          </p>
          <p>
            All customized design orders are delivered via email within 5 to 7 days after receipt of order.
          </p>
          <p>
            We offer a RUSH DELIVERY service through which you can have your first logo within 24 hours by paying just $100 additional! For further help, contact our customer support department.
          </p>

          <h2>Record Maintenance</h2>
          <p>
            We keep your final design archived after we deliver your final files. If you wish to receive the final files again, we can email them upon request.
          </p>

          <h2>Customer Support</h2>
          <p>
            We offer 24-Hour Customer Support to address your questions and queries. You can contact us anytime and we promise a prompt reply.
          </p>

          <h2>Correspondence Policy</h2>
          <p>
            You agree that Cybixlab is not liable for any correspondence from email addresses other than {contact.email} or any phone number not listed on our website. Cybixlab assumes responsibility only for communication through official channels mentioned on our website.
          </p>

          <h2>Money Back Guarantee</h2>
          <p>
            We are extremely confident in our work, which is why we back it up with a money-back guarantee. If we are unable to meet or exceed your expectations, we’ll provide a refund.
          </p>

          <h2>100% Unique Design Guarantee</h2>
          <p>
            At Cybixlab, we promise that all of our logos are produced from scratch. We will provide you a logo that is apt and in complete compliance with your design brief.
          </p>

          <h2>Revision Policy</h2>
          <p>
            Revisions depend on the selected package. Clients can approach us for unlimited free amendments, provided the design and concept remain the same. Revision turnaround time is 48 hours.
          </p>
          <ul>
            <li>STANDARD: Unlimited Storyboard Revisions</li>
            <li>PRO: Unlimited Storyboard Revisions</li>
            <li>PREMIUM: Unlimited Storyboard Revisions</li>
          </ul>

          <h2>SMS Consent Communication</h2>
          <p>
            The information ({contact.whatsapp}) obtained as part of the SMS consent process will not be shared with third parties for marketing purposes.
          </p>

          <h3>Types of SMS Communications</h3>
          <ul>
            <li>Appointment reminders</li>
            <li>Follow-up messages</li>
            <li>Billing inquiries</li>
            <li>Promotions or offers (if applicable)</li>
          </ul>
          <p>
            Example: Hello, this is a friendly reminder of your upcoming appointment. Reply STOP to opt out of SMS messaging at any time.
          </p>

          <h3>Message Frequency</h3>
          <p>
            Message frequency may vary. You may receive up to 2 SMS messages per week regarding your appointments or account status.
          </p>

          <h3>Potential Fees for SMS Messaging</h3>
          <p>
            Please note that standard message and data rates may apply, depending on your carrier’s pricing plan.
          </p>

          <h3>Opt-In Method</h3>
          <ul>
            <li>Verbally, during a conversation</li>
            <li>By filling out a paper form</li>
          </ul>

          <h3>Opt-Out Method</h3>
          <p>
            You can opt out of receiving SMS messages at any time by replying “STOP” to any SMS message you receive. Alternatively, you can contact us directly to request removal from our messaging list.
          </p>

          <h3>Help</h3>
          <p>
            If you are experiencing any issues, you can reply with the keyword HELP or contact us directly.
          </p>

          <h3>Standard Messaging Disclosures</h3>
          <ul>
            <li>Message and data rates may apply.</li>
            <li>You can opt-out at any time by texting “STOP”.</li>
            <li>
              For assistance, text “HELP” or visit our <Link to="/privacy">Privacy Policy</Link> and Terms and Conditions pages.
            </li>
            <li>Message frequency may vary.</li>
          </ul>

          <h2>Questions</h2>
          <p>
            Questions about these terms can go to <a href={`mailto:${contact.email}`}>{contact.email}</a>, call {contact.phone}, or use the{" "}
            <Link to="/contact">contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
