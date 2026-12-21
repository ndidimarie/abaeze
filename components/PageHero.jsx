export default function PageHero({ eyebrow, title, gold, children }) {
  return (
    <header className="phero pattern"><div className="wrap">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title} {gold && <span className="goldtext">{gold}</span>}</h1>
      {children && <p className="lead">{children}</p>}
    </div></header>
  );
}
