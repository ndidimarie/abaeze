"use client";
import { useState } from "react";
import { useAccount, useSwitchChain, useWalletClient, usePublicClient } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { parseUnits, isAddress } from "viem";
import contracts from "@/lib/contracts.json";
import { ALLOCATION } from "@/lib/site";
import WalletButton from "@/components/WalletButton";

// Test network only. Switching to Base mainnet is a deliberate code change after the audit and legal sign-off.
const CHAIN = baseSepolia;
const EXPLORER = "https://sepolia.basescan.org";
const CLIFF = 365 * 24 * 3600, VEST = 3 * 365 * 24 * 3600; // placeholder team vesting terms

export default function DeployTool() {
  const { address, chain, isConnected } = useAccount();
  const { switchChain } = useSwitchChain();
  const { data: wallet } = useWalletClient({ chainId: CHAIN.id });
  const pub = usePublicClient({ chainId: CHAIN.id });
  const [token, setToken] = useState("");
  const [wallets, setWallets] = useState({});
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const say = (m) => setLog((l) => [...l, m]);
  const onChain = chain && chain.id === CHAIN.id;
  const addrFor = (i) => wallets[i] || address || "";

  async function deploy() {
    setBusy(true);
    try {
      say("Deploying ABAEZE Core (ABC)… confirm in your wallet.");
      const hash = await wallet.deployContract({ abi: contracts.ABC.abi, bytecode: contracts.ABC.bytecode, args: [address], account: address, chain: CHAIN });
      say("Sent: " + EXPLORER + "/tx/" + hash);
      const r = await pub.waitForTransactionReceipt({ hash });
      setToken(r.contractAddress);
      say("ABC deployed at " + r.contractAddress);
    } catch (e) { say("Stopped: " + (e.shortMessage || e.message)); }
    setBusy(false);
  }

  async function mintAll() {
    if (!isAddress(token)) return say("Enter or deploy the ABC contract address first.");
    for (let i = 0; i < ALLOCATION.length; i++) if (!isAddress(addrFor(i))) return say("Wallet address for " + ALLOCATION[i][0] + " is not valid.");
    setBusy(true);
    try {
      const max = parseUnits("5000000000", 18);
      for (let i = 0; i < ALLOCATION.length; i++) {
        const [label, pct] = ALLOCATION[i];
        let to = addrFor(i);
        if (label.startsWith("Team")) {
          const now = Math.floor(Date.now() / 1000);
          say("Deploying team vesting wallet (12-month cliff, then 36 months)… confirm in your wallet.");
          const vh = await wallet.deployContract({ abi: contracts.Vesting.abi, bytecode: contracts.Vesting.bytecode, args: [to, BigInt(now + CLIFF), BigInt(VEST)], account: address, chain: CHAIN });
          const vr = await pub.waitForTransactionReceipt({ hash: vh });
          to = vr.contractAddress;
          say("Team vesting wallet: " + to);
        }
        const amount = (max * BigInt(pct)) / 100n;
        say(`Minting ${pct}% to ${label}… confirm in your wallet.`);
        const h = await wallet.writeContract({ abi: contracts.ABC.abi, address: token, functionName: "mint", args: [to, amount], account: address, chain: CHAIN });
        await pub.waitForTransactionReceipt({ hash: h });
        say(`Done: ${label} → ${to}`);
      }
      say("All 5,000,000,000 ABC minted. View: " + EXPLORER + "/token/" + token);
    } catch (e) { say("Stopped: " + (e.shortMessage || e.message)); }
    setBusy(false);
  }

  return (
    <div>
      <div className="warnbox"><b>Test network only.</b> This tool deploys to Base Sepolia, where coins have no value. Get free test ETH from a Base Sepolia faucet first (see the steps below). The live launch waits for the audit and legal sign-off.</div>
      <div className="steps">
        <div className="step2"><div><h3>Connect the wallet that will be admin</h3><p>This wallet controls minting. For the live launch it should be the Foundation&apos;s multi-signature wallet.</p><WalletButton big />
          {isConnected && !onChain && <div><button type="button" className="btn btn-line" style={{ cursor: "pointer" }} onClick={() => switchChain({ chainId: CHAIN.id })}>Switch to Base Sepolia</button></div>}
        </div></div>
        <div className="step2"><div><h3>Get free test ETH</h3><p>Use a Base Sepolia faucet, for example the free faucet in Coinbase Wallet&apos;s settings or <a className="goldtext" href="https://docs.base.org/base-chain/tools/network-faucets" target="_blank" rel="noopener">the faucets listed by Base</a>. You need only a tiny amount.</p></div></div>
        <div className="step2"><div><h3>Deploy the ABC contract</h3><p>Creates the token with its 5 billion cap. Nothing is minted yet.</p>
          <button type="button" className="btn btn-gold" style={{ border: 0, cursor: "pointer" }} disabled={!onChain || !wallet || busy} onClick={deploy}>Deploy ABC</button>
          <div className="drow" style={{ marginTop: 14 }}><span>Or use an existing ABC address</span><input value={token} onChange={(e) => setToken(e.target.value.trim())} placeholder="0x…" /></div>
        </div></div>
        <div className="step2"><div><h3>Mint the white-paper allocation</h3><p>On the test network every bucket can go to your own wallet. For the live launch each bucket gets its own published wallet.</p>
          <div className="dgrid">{ALLOCATION.map(([label, pct], i) => (
            <div className="drow" key={label}><span>{label} ({pct}%)</span><input value={addrFor(i)} onChange={(e) => setWallets({ ...wallets, [i]: e.target.value.trim() })} placeholder="0x…" /></div>
          ))}</div>
          <button type="button" className="btn btn-gold" style={{ border: 0, cursor: "pointer", marginTop: 16 }} disabled={!onChain || !wallet || busy || !token} onClick={mintAll}>Mint all 5B ABC</button>
        </div></div>
        <div className="step2"><div><h3>Show it on the website</h3><p>In Vercel, add <b>NEXT_PUBLIC_ABC_ADDRESS</b> = your contract address (and <b>NEXT_PUBLIC_ABC_CHAIN</b> = base-sepolia), then redeploy. The Token page will show live supply, balances and an &quot;Add ABC to my wallet&quot; button.</p></div></div>
      </div>
      {log.length > 0 && <div className="dlog" aria-live="polite">{log.join("\n")}</div>}
    </div>
  );
}
