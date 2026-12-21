// Markup the existing Wix-backed scripts attach to (/js/launch.js, /js/join.js, /js/contact.js).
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
        <form id="launchForm" noValidate>
          <div className="lf-fields"><div className="lf-field"><input type="email" placeholder="Your email address" disabled aria-label="Loading sign-up form" /></div></div>
          <button type="submit" className="btn btn-gold">Notify Me at Launch</button>
        </form>
        <p id="launchError" role="alert"></p>
        <div id="launchThanks" role="status"></div>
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
      <form id="joinForm" noValidate>
        <div className="jf-fields"><div className="jf-field"><input type="email" placeholder="Your email address" disabled aria-label="Loading sign-up form" /></div></div>
        <button type="submit" className="btn btn-gold" style={{ border: 0, cursor: "pointer" }}>Get Early Access</button>
      </form>
      <p id="joinError" className="jf-formerr" role="alert"></p>
      <div id="joinThanks" className="thanks" role="status"></div>
    </div></section>
  );
}
