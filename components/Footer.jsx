import { COIN_SM, DISCLAIMER, WHITEPAPER } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="sitefoot">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <a className="brand" href="/"><img src={COIN_SM} alt="" /><span className="goldtext">ABAEZE</span></a>
            <p className="ftag">The Band of Kings. The chosen choose themselves.</p>
          </div>
          <div><h4>Explore</h4><a href="/about/">About</a><a href="/token/">Token</a><a href="/roadmap/">Roadmap</a><a href="/shop/">Shop</a></div>
          <div><h4>Get involved</h4><a href="/how-to-get-started/">How to Get Started</a><a href="/presale/">Presale</a><a href="/join/">Become a Member</a><a href="/contact/">Contact</a></div>
          <div><h4>Resources</h4><a href="/whitepaper/">White Paper</a><a href={WHITEPAPER} target="_blank" rel="noopener">Download PDF</a><a href="/faq/">FAQ</a><a href="/legal/">Legal &amp; Risk</a></div>
        </div>
        <p className="disc">{DISCLAIMER}</p>
        <p className="copy">© 2026 ABAEZE Foundation · abaeze.com</p>
      </div>
    </footer>
  );
}
