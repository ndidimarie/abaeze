"use client";
import { useEffect, useRef, useState } from "react";
import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";

const short = (a) => a.slice(0, 6) + "…" + a.slice(-4);
const label = (c) => (c.id === "coinbaseWalletSDK" ? "Coinbase Wallet" : c.name === "Injected" ? "Browser wallet (MetaMask, Rabby…)" : c.name);

export default function WalletButton({ big = false }) {
  const { address, isConnected, chain } = useAccount();
  const { connectors, connect, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const f = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", f); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("click", f); document.removeEventListener("keydown", k); };
  }, []);
  const cls = "btn " + (isConnected ? "btn-line" : "btn-gold") + " walletbtn" + (big ? " big" : "");
  if (!mounted) return <button className={cls} type="button">Connect Wallet</button>;
  const onBase = chain && (chain.id === base.id || chain.id === baseSepolia.id);
  return (
    <div className="wallet" ref={ref}>
      <button type="button" className={cls} aria-expanded={open} onClick={() => setOpen(!open)}>
        {isConnected ? <><i className={"dotc" + (onBase ? " ok" : "")} />{short(address)}</> : isPending ? "Connecting…" : "Connect Wallet"}
      </button>
      {open && (
        <div className="wmenu" role="menu">
          {!isConnected ? (
            <>
              <p className="wtitle">Connect a wallet</p>
              {connectors.map((c) => (
                <button key={c.uid} type="button" role="menuitem" onClick={() => { connect({ connector: c }); setOpen(false); }}>{label(c)}</button>
              ))}
              <a className="wnew" href="/how-to-get-started/">New to wallets? Start here</a>
              {error && <p className="werr">{error.shortMessage || error.message}</p>}
            </>
          ) : (
            <>
              <p className="wtitle">{short(address)}</p>
              <p className="wnet">Network: {chain ? chain.name : "Unsupported network"}</p>
              {!onBase && <button type="button" role="menuitem" onClick={() => switchChain({ chainId: base.id })}>Switch to Base</button>}
              <button type="button" role="menuitem" onClick={() => { navigator.clipboard && navigator.clipboard.writeText(address); setOpen(false); }}>Copy address</button>
              <button type="button" role="menuitem" onClick={() => { disconnect(); setOpen(false); }}>Disconnect</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
