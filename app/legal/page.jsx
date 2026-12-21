import PageHero from "@/components/PageHero";
import { DISCLAIMER } from "@/lib/site";

export const metadata = { title: "Legal & Risk" };

export default function Legal() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Legal position &" gold="risk disclosures." />
      <section><div className="wrap prose">
        <h2 style={{ marginTop: 0 }}>Our legal position</h2>
        <p>ABAEZE is working with legal counsel on how ABC is structured and offered. Our full position, including how any presale complies with applicable securities laws, will be published on this page before the presale opens.</p>
        <p><strong>No sale is open.</strong> ABC is not currently offered for sale, and joining the Launch List is not a purchase, reservation or commitment.</p>
        <h2>Important risks</h2>
        <ul>
          <li>Digital assets can lose some or all of their value and may be hard to sell.</li>
          <li>Smart contracts can contain bugs despite audits and testing.</li>
          <li>Laws and regulations about digital assets are changing and may affect ABC.</li>
          <li>Features described in the white paper may change, be delayed or never be built.</li>
          <li>You are responsible for your wallet and recovery phrase. Lost keys cannot be recovered.</li>
        </ul>
        <h2>Disclaimer</h2>
        <p>{DISCLAIMER}</p>
      </div></section>
    </>
  );
}
