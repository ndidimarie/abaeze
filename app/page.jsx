import Script from "next/script";
import { COIN, ROADMAP, UTILITY, WHITEPAPER } from "@/lib/site";
import { LaunchList } from "@/components/Forms";

export default function Home() {
  return (
    <>
      <header className="hero" id="top"><canvas id="space" aria-hidden="true"></canvas><div className="wrap">
        <div>
          <div className="eyebrow">ABC · Abaeze Core</div>
          <h1 className="goldtext">ABAEZE</h1>
          <div className="sub">The chosen choose themselves.</div>
          <p>A decentralized ownership economy that moves identity, assets, permissions and economic participation closer to you, so the apps can change but what you own stays yours.</p>
          <div className="ctas">
            <a href="/how-to-get-started/" className="btn btn-gold">How to Get Started</a>
            <a href="/whitepaper/" className="btn btn-line">Read the White Paper</a>
          </div>
          <div className="meaning"><span className="bar"></span><span><b>ABAEZE</b> &nbsp;· The Band of Kings</span></div>
        </div>
        <div className="coinbox"><div className="stage" id="stage">
          <div className="fx" id="fx"></div>
          <div className="spinner" id="spinner">
            <div className="face front"><img src={COIN} alt="ABAEZE gold coin, Band of Kings" /><div className="shine"></div><div className="scan"></div></div>
          </div>
        </div></div>
      </div></header>

      <div className="stats4">
        <div><b className="goldtext">5B</b><small>ABC max supply</small></div>
        <div><b className="goldtext">Base</b><small>Ethereum Layer 2</small></div>
        <div><b className="goldtext">ERC-20</b><small>Token standard</small></div>
        <div><b className="goldtext">50%</b><small>Foundation treasury</small></div>
      </div>

      <section className="pattern"><div className="wrap">
        <div className="eyebrow">Why We Exist</div>
        <h2>From platform dependency <span className="goldtext">to ownership.</span></h2>
        <div className="cards3">
          <div className="gcard"><div className="num">01 · THE PROBLEM</div><h3>The extractive internet</h3><p>People spend years building profiles, audiences and reputations on platforms they don&apos;t control. Their data is monetized out of sight, and access can change with a policy update.</p></div>
          <div className="gcard"><div className="num">02 · OUR ANSWER</div><h3>Ownership at the foundation</h3><p>ABAEZE moves identity, assets and permissions into shared infrastructure, so ownership is portable across apps and verifiable instead of assumed.</p></div>
          <div className="gcard"><div className="num">03 · THE OPPORTUNITY</div><h3>An economy of owners</h3><p>Creators paid directly, entrepreneurs trading in trusted networks, communities publishing on their own terms, and people choosing to learn, build and own.</p></div>
        </div>
      </div></section>

      <section id="vision"><div className="wrap">
        <div className="eyebrow">The I · O · V · I Framework</div>
        <h2>Four functions. <span className="goldtext">One ownership layer.</span></h2>
        <div className="grid4">
          <div className="card"><div className="ic"><span>I</span></div><h3>Identity</h3><p>Portable, verifiable credentials you control. Share only what an interaction needs.</p></div>
          <div className="card"><div className="ic"><span>O</span></div><h3>Ownership</h3><p>Your assets, creations and digital rights, recorded on-chain and portable across apps.</p></div>
          <div className="card"><div className="ic"><span>V</span></div><h3>Verification</h3><p>Trust that&apos;s proven, not assumed. Claims and transactions independently validated.</p></div>
          <div className="card"><div className="ic"><span>I</span></div><h3>Intelligence</h3><p>AI that works inside your permissions, with clear provenance and consent.</p></div>
        </div>
      </div></section>

      <section className="pattern" style={{ background: "var(--ink2)" }}><div className="wrap">
        <div className="eyebrow">Token Utility</div>
        <h2>What ABC is <span className="goldtext">built to do.</span></h2>
        <p className="lead">ABC is the proposed utility and participation token of the ABAEZE ecosystem. Its purpose is to coordinate useful activity, not to promise appreciation.</p>
        <div className="cards3">
          {UTILITY.map(([t, d]) => <div className="gcard" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
        <a className="more-link" href="/token/">View full tokenomics →</a>
      </div></section>

      <section><div className="wrap">
        <div className="eyebrow">The Path</div>
        <h2>Roadmap</h2>
        <div className="rlist">
          {ROADMAP.slice(0, 4).map(([ph, t, d, s]) => (
            <div className={"ritem" + (s === "In progress" ? " on" : "")} key={ph}>
              <div className="ph">{ph}<span className={"badge" + (s === "In progress" ? " on" : "")}>{s}</span></div>
              <h3>{t}</h3><p>{d}</p>
            </div>
          ))}
        </div>
        <a className="more-link" href="/roadmap/">View full roadmap →</a>
      </div></section>

      <section style={{ background: "var(--ink2)" }}><div className="wrap center">
        <div className="eyebrow">Our Story</div>
        <h2>Built for every <span className="goldtext">builder.</span></h2>
        <p className="lead">Creators, entrepreneurs, developers, educators and communities: people who learn, build, own and create their own economic options.</p>
        <div className="story"><video controls preload="none" poster="/video/abaeze-story.jpg" playsInline><source src="/video/abaeze-story.mp4" type="video/mp4" /></video></div>
      </div></section>

      <section id="community" className="people"><div className="wrap">
        <div className="ppl" id="ppl"></div>
        <div className="quote">“Applications can change. Technology can evolve. <span className="goldtext">Ownership remains.</span>”</div>
      </div></section>

      <LaunchList />

      <section id="shop" className="shopstrip"><div className="wrap">
        <div className="sshead"><div>
          <div className="eyebrow">The Official Collection</div>
          <h2>Wear the <span className="goldtext">crown.</span></h2>
          <div className="ssgive"><b className="goldtext">50%</b><span>of every purchase goes back into the ABAEZE platform.</span></div>
        </div>
        <div className="ssctl"><button type="button" className="ssarrow" data-dir="-1" aria-label="Scroll left">←</button><button type="button" className="ssarrow" data-dir="1" aria-label="Scroll right">→</button><a href="/shop/" className="btn btn-gold">Shop all</a></div>
        </div>
        <div className="strip" id="strip"></div>
      </div></section>

      <section id="whitepaper"><div className="wrap" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 50, alignItems: "center" }}>
        <img src={COIN} alt="" style={{ width: 160 }} />
        <div>
          <div className="eyebrow">White Paper V1.0 · Gold Edition</div>
          <h2 style={{ fontSize: 34 }}>Read the full vision.</h2>
          <p className="lead" style={{ marginBottom: 26 }}>Infrastructure, token design, the consent-based data economy, governance and security, all in the ABAEZE white paper.</p>
          <a href={WHITEPAPER} target="_blank" rel="noopener" className="btn btn-line">Download the White Paper (PDF)</a>
        </div>
      </div></section>

      <Script src="/js/home.js" strategy="afterInteractive" />
      <Script type="module" src="/js/launch.js" strategy="afterInteractive" />
      <Script type="module" src="/js/shop-strip.js" strategy="afterInteractive" />
    </>
  );
}
