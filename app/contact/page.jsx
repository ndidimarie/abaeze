import Script from "next/script";
import PageHero from "@/components/PageHero";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to the" gold="Band of Kings.">
        Partnerships, press, community or general questions. Send a note and the team will get back to you.
      </PageHero>
      <section><div className="wrap">
        <div className="lcard formcard">
          <form id="contactForm" noValidate>
            <div className="lf-fields"><div className="lf-field"><input type="email" placeholder="Your email address" disabled aria-label="Loading contact form" /></div></div>
            <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center", border: 0, cursor: "pointer" }}>Send Message</button>
          </form>
          <p id="contactError" role="alert" style={{ color: "#ff9b8a", marginTop: 10 }}></p>
          <div id="contactThanks" role="status" style={{ display: "none", color: "var(--gold2)", textAlign: "center", padding: "30px 10px", fontFamily: "Cinzel, serif" }}></div>
        </div>
      </div></section>
      <Script type="module" src="/js/contact.js" strategy="afterInteractive" />
    </>
  );
}
