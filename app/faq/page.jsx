import PageHero from "@/components/PageHero";
import { WHITEPAPER } from "@/lib/site";

export const metadata = { title: "FAQ" };

const QA = [
  ["What is ABAEZE?", "ABAEZE, the Band of Kings, is a proposed decentralized ownership ecosystem. It puts identity, assets, permissions and economic participation into shared infrastructure, so what you own stays yours even as apps change."],
  ["What is ABC?", "ABC (Abaeze Core) is the proposed utility and participation token of the ecosystem, used for marketplace settlement, creator rewards, governance, developer incentives, games and approved consent-based data transactions."],
  ["Which blockchain is ABC on?", "Base, an Ethereum Layer 2 network with low fees that works with standard Ethereum wallets such as MetaMask and Coinbase Wallet."],
  ["How many ABC will exist?", "A maximum of 5,000,000,000, fixed in the smart contract. See the Token page for the full allocation."],
  ["Can I buy ABC now?", "Not yet. The presale opens after legal review and a security audit. Join the Launch List on the Presale page to hear first."],
  ["What can I pay with?", "The plan is ETH and USDC on Base directly, with BTC and SOL accepted through a conversion partner. Final options will be announced with the presale."],
  ["Is ABC an investment?", "ABC is designed for use inside the ecosystem. It has no guaranteed yield, price floor or appreciation, and nothing on this site is investment advice."],
  ["How is the treasury protected?", "The Foundation's allocation is held in published multi-signature wallets with spending mandates and regular public reporting. Team tokens are locked in an on-chain vesting contract."],
  ["What wallet should I use?", "Any Ethereum wallet that supports Base. MetaMask and Coinbase Wallet are the most common. Our How to Get Started page walks you through it."],
  ["Where does merch money go?", "50% of proceeds from the official ABAEZE shop go back into building the platform."],
  ["Where can I read the details?", "Download the White Paper V1.0 from the White Paper page."],
];

export default function Faq() {
  return (
    <>
      <PageHero eyebrow="Questions" title="Frequently asked" gold="questions." />
      <section><div className="wrap">
        <div className="faq" style={{ marginTop: 0 }}>
          {QA.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
        <p className="lead" style={{ marginTop: 34 }}>Still have a question? <a href="/contact/" className="goldtext">Contact us</a> or read the <a href={WHITEPAPER} target="_blank" rel="noopener" className="goldtext">White Paper</a>.</p>
      </div></section>
    </>
  );
}
