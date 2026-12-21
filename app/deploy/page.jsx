import PageHero from "@/components/PageHero";
import DeployTool from "./DeployTool";
export const metadata = { title: "Launch tool", robots: { index: false, follow: false } };
export default function Deploy() {
  return (
    <>
      <PageHero eyebrow="Private · Foundation use" title="ABC" gold="launch tool.">Deploy and mint ABC from your own wallet. Nothing here is linked from the site.</PageHero>
      <section><div className="wrap"><DeployTool /></div></section>
    </>
  );
}
