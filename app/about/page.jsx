import Script from "next/script";
import PageHero from "@/components/PageHero";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About ABAEZE" title="The Band of" gold="Kings.">
        ABAEZE is a proposed Ethereum-compatible ecosystem built around digital sovereignty: people and organizations keeping meaningful control over identity, assets, creative work, permissions and economic participation.
      </PageHero>
      <section><div className="wrap cards2" style={{ marginTop: 0 }}>
        <div className="gcard"><div className="num">MISSION</div><h3>Move ownership into the infrastructure</h3><p>The modern internet made communication and commerce easier but concentrated custody of identity, audiences and earnings inside a few organizations. ABAEZE moves ownership deeper into the foundation, so applications can change without ownership disappearing with them.</p></div>
        <div className="gcard"><div className="num">VISION</div><h3>Owners, not just users</h3><p>A digital economy where people take part as owners rather than as sources of attention and data. The goal is not to eliminate centralized services, but to give everyone a credible, portable foundation underneath them.</p></div>
      </div></section>
      <section className="pattern" style={{ background: "var(--ink2)" }}><div className="wrap">
        <div className="eyebrow">The Cultural Thesis</div>
        <h2>The chosen <span className="goldtext">choose themselves.</span></h2>
        <p className="lead">ABAEZE is also a culture of self-sufficiency, financial education, entrepreneurship and financial independence. The phrase expresses agency: people choosing to learn, build, own, collaborate and create their own economic options.</p>
        <div className="cards3">
          {[["Digital ownership", "Assets, creations and rights that stay yours across apps."], ["Decentralized identity", "Credentials that travel with you instead of being rebuilt on every platform."], ["Creator monetization", "Direct wallet relationships and programmable pay for creators."], ["Tokenized data & assets", "Consent-based, purpose-limited data transactions with receipts."], ["Governance participation", "Progressive decentralization, with checks against capture."], ["Privacy-focused commerce", "Trade and transact without handing over more than you need."]].map(([t, d]) => <div className="gcard" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div></section>
      <section id="community" className="people"><div className="wrap">
        <div className="center"><div className="eyebrow">Who It&apos;s For</div><h2>Built for every <span className="goldtext">builder.</span></h2></div>
        <div className="ppl" id="ppl"></div>
      </div></section>
      <section id="ecosystem" className="pattern"><div className="wrap">
        <div className="eyebrow">The Ecosystem</div>
        <h2>One ownership layer.<br /><span className="goldtext">Many kingdoms.</span></h2>
        <div className="apps">
          <div className="app"><span className="tag">Control Center</span><h3>ABAEZE Wallet</h3><p>Hold ABC, manage credentials, see your earnings and approve or revoke data permissions from one consent dashboard.</p></div>
          <div className="app"><span className="tag">Social · Commerce</span><h3>Switchboard</h3><p>Relationships, ideas and international trade, with portable profiles, verified sellers and direct creator support.</p></div>
          <div className="app"><span className="tag">Strategy Game</span><h3>R›O›K</h3><p>Reign of Kemet: build societies through resources, trade and diplomacy while learning real economics.</p></div>
          <div className="app"><span className="tag">Community Media</span><h3>MI-NARRATIVE</h3><p>Tell your community&apos;s story with timestamped provenance, creator ownership and direct reader support.</p></div>
        </div>
      </div></section>
      <Script src="/js/home.js" strategy="afterInteractive" />
    </>
  );
}
