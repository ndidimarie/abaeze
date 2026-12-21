import Script from "next/script";
import PageHero from "@/components/PageHero";
import WalletButton from "@/components/WalletButton";
import { LaunchList } from "@/components/Forms";

export const metadata = { title: "Presale" };

export default function Presale() {
  return (
    <>
      <PageHero eyebrow="ABC Presale" title="Join the" gold="presale.">
        The ABC presale will open after legal review and the smart-contract audit are complete. Join the Launch List to be first to hear the rounds, dates and price.
      </PageHero>
      <section><div className="wrap">
        <div className="pstat"><i />Status: not yet open · Launch List open now</div>
        <div className="cards3">
          <div className="gcard"><div className="num">ROUND 1</div><h3>Dates to be announced</h3><p>Round size, price and per-person limits will be published here and emailed to the Launch List first.</p></div>
          <div className="gcard"><div className="num">ROUND 2</div><h3>Dates to be announced</h3><p>Any later round follows the same process and disclosures.</p></div>
          <div className="gcard"><div className="num">PAY WITH</div><h3>ETH · USDC · BTC · SOL</h3><p>ETH and USDC on Base directly. BTC and SOL through a supported conversion partner.</p></div>
        </div>
      </div></section>
      <section className="pattern" style={{ background: "var(--ink2)" }}><div className="wrap">
        <div className="eyebrow">How It Will Work</div>
        <h2>Four steps <span className="goldtext">to ABC.</span></h2>
        <div className="steps">
          <div className="step2"><div><h3>Connect your wallet</h3><p>Use MetaMask, Coinbase Wallet or another Ethereum wallet on the Base network.</p><WalletButton big /></div></div>
          <div className="step2"><div><h3>Verify your identity</h3><p>A quick identity check is required before buying, and some countries and states may be excluded.</p></div></div>
          <div className="step2"><div><h3>Choose your amount and pay</h3><p>Pay in ETH or USDC on Base, or use BTC or SOL through the conversion partner.</p></div></div>
          <div className="step2"><div><h3>Receive ABC</h3><p>ABC is delivered to your wallet. Always check the contract address against the Token page.</p></div></div>
        </div>
        <div className="warnbox"><b>Stay safe:</b> ABAEZE will never DM you, ask for your recovery phrase, or ask you to send crypto to an address that isn&apos;t published on abaeze.com.</div>
      </div></section>
      <LaunchList />
      <Script type="module" src="/js/launch.js" strategy="afterInteractive" />
    </>
  );
}
