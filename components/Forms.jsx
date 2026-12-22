import MailchimpForm from "./MailchimpForm";

const NAME = { name: "FNAME", label: "First name", placeholder: "First name", auto: "given-name" };
const EMAIL = { name: "EMAIL", label: "Email", type: "email", placeholder: "Your email address", required: true, auto: "email" };

export function LaunchList() {
  return (
    <section id="launch" className="launch"><div className="wrap launch-grid">
      <div>
        <div className="eyebrow">Early Access</div>
        <h2>Be first when <span className="goldtext">ABC launches.</span></h2>
        <p className="lead">Join the ABC Launch List and we&apos;ll email you the moment presale details are announced. Tell us how you&apos;d most likely pay so we can be ready for you.</p>
        <div className="lpay"><span>ETH</span><span>SOL</span><span>BTC</span><span>USDC</span></div>
        <p className="lfine">Joining is free. It is not a purchase, reservation or commitment, and ABC is not yet available for sale.</p>
      </div>
      <div className="lcard">
        <h3 className="goldtext">SECURE YOUR SPOT</h3>
        <MailchimpForm source="Launch List" submitText="Notify Me at Launch"
          thanks="You're on the ABC Launch List. We'll email you when presale details are announced."
          fields={[NAME, EMAIL, { name: "PAYWITH", label: "I'd most likely pay with", type: "select", options: ["Ethereum (ETH)", "Solana (SOL)", "Bitcoin (BTC)", "USDC", "Not sure yet"] }]} />
      </div>
    </div></section>
  );
}

export function JoinForm() {
  return (
    <section id="join" className="cta"><div className="wrap">
      <div className="eyebrow">ABAEZE · Band of Kings</div>
      <h2>The chosen <span className="goldtext">choose themselves.</span></h2>
      <div className="verbs">BUILD · OWN · LEARN · TRADE · CREATE · VERIFY · GOVERN</div>
      <div className="lcard formcard" style={{ textAlign: "left" }}>
        <MailchimpForm source="Member" submitText="Become a Member" thanks="Welcome to the Band of Kings. We'll be in touch." fields={[NAME, EMAIL]} />
      </div>
    </div></section>
  );
}

export function ContactForm() {
  return (
    <div className="lcard formcard">
      <MailchimpForm source="Contact" submitText="Send Message" thanks="Thanks. Your message is in, and we'll get back to you soon."
        fields={[{ ...NAME, label: "Name", placeholder: "Your name" }, EMAIL, { name: "MESSAGE", label: "Message", type: "textarea", placeholder: "How can we help? (up to 255 characters)", required: true }]} />
    </div>
  );
}
