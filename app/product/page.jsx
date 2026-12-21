import Script from "next/script";
export const metadata = { title: "Shop", description: "Official ABAEZE merch. 50% of proceeds go back into the ABAEZE platform." };
export default function Product() {
  return (
    <section className="shoppage"><div className="wrap">
      <div className="crumbs"><a href="/shop/">← Back to the shop</a></div>
      <div id="pdp"><div className="state">Loading…</div></div>
      <Script type="module" src="/js/product.js" strategy="afterInteractive" />
    </div></section>
  );
}
