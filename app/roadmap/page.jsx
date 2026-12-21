import PageHero from "@/components/PageHero";
import { ROADMAP } from "@/lib/site";

export const metadata = { title: "Roadmap" };

export default function Roadmap() {
  return (
    <>
      <PageHero eyebrow="The Path" title="Roadmap &" gold="adoption.">
        ABAEZE grows in phases, starting with people who have a reason to use its products whatever ABC&apos;s market price.
      </PageHero>
      <section><div className="wrap">
        <div className="rlist" style={{ marginTop: 0 }}>
          {ROADMAP.map(([ph, t, d, s]) => (
            <div className={"ritem" + (s === "In progress" ? " on" : "")} key={ph}>
              <div className="ph">{ph}<span className={"badge" + (s === "In progress" ? " on" : "")}>{s}</span></div>
              <h3>{t}</h3><p>{d}</p>
            </div>
          ))}
        </div>
        <div className="cards2">
          <div className="gcard"><h3>Adoption strategy</h3><p>Creators seeking direct monetization, entrepreneurs seeking trusted networks, communities seeking portable publishing, institutions seeking verifiable credentials, and anyone wanting clearer identity and data controls.</p></div>
          <div className="gcard"><h3>Developer ecosystem</h3><p>Open APIs, SDKs, reference contracts, test environments and grants, so others can build on ABAEZE while shared standards reduce fragmentation.</p></div>
        </div>
      </div></section>
    </>
  );
}
