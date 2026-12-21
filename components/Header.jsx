"use client";
import { useState } from "react";
import WalletButton from "./WalletButton";
import { COIN_SM, NAV } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sitenav">
      <div className="wrap">
        <a href="/" className="brand"><img src={COIN_SM} alt="" /><span className="goldtext">ABAEZE</span></a>
        <div className={"links" + (open ? " open" : "")}>
          {NAV.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
          <a href="/join/" className="mobonly">Become a Member</a>
        </div>
        <div className="navact">
          <a href="/join/" className="navmember">Become a Member</a>
          <button type="button" className="cartbtn" id="cartBtn" aria-label="Open cart">Cart <span className="n" id="cartCount"></span></button>
          <a href="/presale/" className="btn btn-line navpresale">Join Presale</a>
          <WalletButton />
          <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        </div>
      </div>
    </nav>
  );
}
