"use client";
import { useAccount, useReadContract } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";
import { formatUnits } from "viem";
import contracts from "@/lib/contracts.json";
import { ABC_ADDRESS, ABC_CHAIN } from "@/lib/site";

const chain = ABC_CHAIN === "base" ? base : baseSepolia;
const explorer = chain.id === base.id ? "https://basescan.org" : "https://sepolia.basescan.org";

export default function ContractInfo() {
  const { address } = useAccount();
  const enabled = !!ABC_ADDRESS;
  const supply = useReadContract({ abi: contracts.ABC.abi, address: ABC_ADDRESS || undefined, functionName: "totalSupply", chainId: chain.id, query: { enabled } });
  const bal = useReadContract({ abi: contracts.ABC.abi, address: ABC_ADDRESS || undefined, functionName: "balanceOf", args: [address], chainId: chain.id, query: { enabled: enabled && !!address } });
  async function addToWallet() {
    if (!window.ethereum) return alert("Open this page in a browser with a crypto wallet installed.");
    try {
      await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x" + chain.id.toString(16) }] });
      await window.ethereum.request({ method: "wallet_watchAsset", params: { type: "ERC20", options: { address: ABC_ADDRESS, symbol: "ABC", decimals: 18, image: "https://www.abaeze.com/coin-192.png" } } });
    } catch (e) { console.log(e); }
  }
  return (
    <div className="cbox">
      <dl>
        <dt>Token</dt><dd>ABAEZE Core (ABC)</dd>
        <dt>Standard</dt><dd>ERC-20 · 18 decimals</dd>
        <dt>Network</dt><dd>{chain.id === base.id ? "Base (Ethereum Layer 2)" : "Base Sepolia test network (no real value)"}</dd>
        <dt>Max supply</dt><dd>5,000,000,000 ABC, fixed in the contract</dd>
        <dt>Contract address</dt>
        <dd>{enabled ? <a href={`${explorer}/token/${ABC_ADDRESS}`} target="_blank" rel="noopener" className="goldtext">{ABC_ADDRESS}</a> : "Published here at launch. Ignore any address that doesn't appear on abaeze.com."}</dd>
        {enabled && <><dt>Minted so far</dt><dd>{supply.data !== undefined ? Number(formatUnits(supply.data, 18)).toLocaleString() + " ABC" : "Loading…"}</dd></>}
        {enabled && address && <><dt>Your balance</dt><dd>{bal.data !== undefined ? Number(formatUnits(bal.data, 18)).toLocaleString() + " ABC" : "Loading…"}</dd></>}
      </dl>
      {enabled && <button type="button" className="btn btn-line" style={{ marginTop: 20, cursor: "pointer" }} onClick={addToWallet}>Add ABC to my wallet</button>}
    </div>
  );
}
