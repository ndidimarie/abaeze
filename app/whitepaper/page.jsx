import PageHero from "@/components/PageHero";
import { COIN, WHITEPAPER } from "@/lib/site";

export const metadata = { title: "White Paper" };

const SECTIONS = [
  ["Vision", "From platform dependency to digital sovereignty: people participating as owners, not just sources of attention and data."],
  ["Infrastructure", "Ownership at the infrastructure layer, so it stays persistent, portable and cryptographically verifiable as apps change."],
  ["ABC token", "A utility and participation token with a 5,000,000,000 maximum supply and clear design guardrails."],
  ["Treasury", "50% reserved for the Foundation, governed by multi-signature wallets, spending mandates, reporting and vesting."],
  ["Data economy", "Consent receipts and purpose-limited, compensated data transactions. Price the transaction, never the person."],
  ["Governance & security", "Progressive decentralization with checks against capture, independent audits, testnet operation and bug bounties."],
];

export default function WhitePaper() {
  return (
    <>
      <PageHero eyebrow="White Paper V1.0 · Gold Edition" title="Read the" gold="full vision.">
        Infrastructure, token design, the consent-based data economy, governance and security, in one document.
      </PageHero>
      <section><div className="wrap" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 50, alignItems: "center" }}>
        <img src={COIN} alt="" style={{ width: 200 }} />
        <div>
          <h2 style={{ marginTop: 0 }}>ABAEZE White Paper</h2>
          <p className="lead" style={{ marginBottom: 24 }}>A conceptual design document. It is not an offer to sell securities, a promise of profit, or investment, legal or tax advice.</p>
          <a href={WHITEPAPER} target="_blank" rel="noopener" className="btn btn-gold">Download the White Paper (PDF)</a>
        </div>
      </div></section>
      <section className="pattern" style={{ background: "var(--ink2)" }}><div className="wrap">
        <div className="eyebrow">Inside</div>
        <h2>What it <span className="goldtext">covers</span></h2>
        <div className="cards3">{SECTIONS.map(([t, d]) => <div className="gcard" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
    </>
  );
}
