import { ALLOCATION } from "@/lib/site";
const COLORS = ["#f3d77a", "#d4af37", "#b8932c", "#9c7a1c", "#e8c35a", "#7a5f14", "#c9a646", "#5e4a10"];
export { COLORS };
export default function Donut() {
  let a0 = -Math.PI / 2;
  const R = 100, r = 62, cx = 120, cy = 120;
  const arcs = ALLOCATION.map(([t, pct], i) => {
    const a1 = a0 + (pct / 100) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (rad, ang) => `${cx + rad * Math.cos(ang)} ${cy + rad * Math.sin(ang)}`;
    const d = `M${p(R, a0)} A${R} ${R} 0 ${large} 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 ${large} 0 ${p(r, a0)} Z`;
    a0 = a1;
    return <path key={t} d={d} fill={COLORS[i]} stroke="#0d0b08" strokeWidth="1.5"><title>{`${t}: ${pct}%`}</title></path>;
  });
  return (
    <svg className="donut" viewBox="0 0 240 240" role="img" aria-label="ABC allocation: 50% Foundation treasury">
      {arcs}
      <text x="120" y="114" textAnchor="middle" fill="#f6ecd2" fontFamily="Cinzel, serif" fontSize="26" fontWeight="900">5B</text>
      <text x="120" y="136" textAnchor="middle" fill="#b8ab8a" fontSize="11" letterSpacing="2">MAX SUPPLY</text>
    </svg>
  );
}
