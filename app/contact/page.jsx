import PageHero from "@/components/PageHero";
import { ContactForm } from "@/components/Forms";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to the" gold="Band of Kings.">
        Partnerships, press, community or general questions. Send a note and the team will get back to you.
      </PageHero>
      <section><div className="wrap"><ContactForm /></div></section>
    </>
  );
}
