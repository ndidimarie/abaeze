import Script from "next/script";
export const metadata = { title: "Shop", description: "Official ABAEZE merch: apparel, hats, drinkware and more. 50% of proceeds go back into the ABAEZE platform." };
export default function Shop() {
  return (
    <section className="shoppage"><div className="wrap">
      <header className="shophero">
        <div className="eyebrow">The Official Collection</div>
        <h1 className="goldtext">WEAR THE CROWN</h1>
        <p>Apparel and everyday pieces for the Band of Kings. Made to order and shipped to you.</p>
        <div className="give"><b className="goldtext">50%</b><span><strong>Half of every purchase goes back into the platform</strong>, funding the tools, community and ownership economy we&apos;re building together.</span></div>
      </header>
      <div className="bar">
        <div className="cats" id="cats"></div>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}><span className="count" id="count"></span><select id="sort" aria-label="Sort products"></select></div>
      </div>
      <div id="list"></div>
      <div className="more"><button type="button" className="btn btn-line" id="more" hidden>Load more</button></div>
      <Script type="module" src="/js/shop.js" strategy="afterInteractive" />
    </div></section>
  );
}
