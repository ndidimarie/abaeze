"use client";
import { useAccount, useSwitchChain } from "wagmi";
import { base } from "wagmi/chains";
export default function AddBase() {
  const { isConnected, chain } = useAccount();
  const { switchChain, isPending } = useSwitchChain();
  if (!isConnected) return <p style={{ marginTop: 10, color: "var(--gold2)" }}>Connect your wallet first (button at the top of the page), then come back to this step.</p>;
  if (chain && chain.id === base.id) return <p style={{ marginTop: 10, color: "#4fd18b" }}>You&apos;re on Base.</p>;
  return <button type="button" className="btn btn-line" style={{ cursor: "pointer" }} onClick={() => switchChain({ chainId: base.id })}>{isPending ? "Check your wallet…" : "Add / switch to Base"}</button>;
}
