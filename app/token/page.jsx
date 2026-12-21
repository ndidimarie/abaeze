import PageHero from "@/components/PageHero";
import Donut, { COLORS } from "@/components/Donut";
import ContractInfo from "@/components/ContractInfo";
import { ALLOCATION, UTILITY } from "@/lib/site";

export const metadata = { title: "ABC Token" };

export default function Token() {
  return (
    <>
      <PageHero eyebrow="ABC · Abaeze Core" title="The" gold="ABC token.">
        ABC is the proposed native utility and participation token of the ABAEZE ecosystem: an ERC-20 token on Base, an Ethereum Layer 2, with a fixed maximum of 5 billion.
      </PageHero>
      <section><div className="wrap">
        <div className="eyebrow">Tokenomics</div>
        <h2>Proposed <span className="goldtext">allocation</span></h2>
        <div className="tok">
          <Donut />
          <table className="gtable key">
            <thead><tr><th>Bucket</th><th className="r">Share</th><th className="r">ABC</th></tr></thead>
            <tbody>{ALLOCATION.map(([t, p, n], i) => <tr key={t}><td><i style={{ background: COLORS[i] }} />{t}</td><td className="r">{p}%</td><td className="r">{n}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="cards3">
          <div className="gcard"><h3>Treasury controls</h3><p>The Foundation&apos;s 50% sits in published multi-signature wallets with defined spending mandates and regular public reporting.</p></div>
          <div className="gcard"><h3>Vesting & lockups</h3><p>Team and long-term contributor tokens are locked in an on-chain vesting contract anyone can inspect.</p></div>
          <div className="gcard"><h3>Hard cap</h3><p>The contract can never create more than 5,000,000,000 ABC. Holders can burn their own tokens.</p></div>
        </div>
      </div></section>
      <section className="pattern" style={{ background: "var(--ink2)" }}><div className="wrap">
        <div className="eyebrow">Utility</div>
        <h2>What ABC <span className="goldtext">does</span></h2>
        <div className="cards3">{UTILITY.map(([t, d]) => <div className="gcard" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        <div className="warnbox"><b>Design guardrails:</b> ABC is not a stablecoin, has no guaranteed yield, price floor or appreciation, and is not redeemable for personal data. Public distribution, staking and similar features wait for legal review.</div>
      </div></section>
      <section><div className="wrap">
        <div className="eyebrow">On-Chain</div>
        <h2>Contract <span className="goldtext">details</span></h2>
        <ContractInfo />
      </div></section>
    </>
  );
}
