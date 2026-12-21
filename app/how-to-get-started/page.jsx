import PageHero from "@/components/PageHero";
import WalletButton from "@/components/WalletButton";
import AddBase from "@/components/AddBase";

export const metadata = { title: "How to Get Started" };

export default function GetStarted() {
  return (
    <>
      <PageHero eyebrow="New to crypto?" title="How to get" gold="started.">
        Six steps to be ready for ABC. No experience needed, and nothing here costs money until the presale opens.
      </PageHero>
      <section><div className="wrap">
        <div className="steps" style={{ marginTop: 0 }}>
          <div className="step2"><div><h3>Get a crypto wallet</h3><p>A wallet is the app that holds your crypto and lets you sign in to sites like this one. Popular choices:</p><ul><li><a className="goldtext" href="https://metamask.io/download/" target="_blank" rel="noopener">MetaMask</a>, as a phone app or browser extension</li><li><a className="goldtext" href="https://www.coinbase.com/wallet" target="_blank" rel="noopener">Coinbase Wallet</a>, as a phone app or browser extension</li></ul><p>Download only from the official site or your phone&apos;s app store.</p></div></div>
          <div className="step2"><div><h3>Protect your recovery phrase</h3><p>Your wallet gives you 12 or 24 words. Write them on paper and keep them somewhere safe and offline. Anyone with these words controls your wallet. ABAEZE will never ask for them.</p></div></div>
          <div className="step2"><div><h3>Connect to abaeze.com</h3><p>Tap Connect Wallet and approve the connection in your wallet app. Connecting only shares your public address.</p><WalletButton big /></div></div>
          <div className="step2"><div><h3>Add the Base network</h3><p>ABC lives on Base, a low-fee Ethereum Layer 2. One tap adds it to your wallet.</p><AddBase /></div></div>
          <div className="step2"><div><h3>Join the Launch List</h3><p>Get presale dates, price and instructions by email first.</p><a href="/presale/#launch" className="btn btn-gold">Join the Launch List</a></div></div>
          <div className="step2"><div><h3>When the presale opens, fund your wallet</h3><p>You&apos;ll need ETH or USDC on Base to buy ABC, plus a little ETH for network fees (usually a few cents on Base). We&apos;ll explain the options, including BTC and SOL, when the presale is announced.</p></div></div>
        </div>
        <div className="warnbox"><b>Safety checklist:</b> only use links from abaeze.com; check the ABC contract address on the Token page; never share your recovery phrase; ABAEZE staff will never DM you first about buying.</div>
      </div></section>
    </>
  );
}
