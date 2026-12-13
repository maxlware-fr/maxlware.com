export default function SectionHeading({ label, title, aside, id }) {
  return (
    <header className="section-head">
      <p className="eyebrow">{label}</p>
      <div className="section-head__row">
        <h2 id={id}>{title}</h2>
        {aside && <p className="section-head__aside">{aside}</p>}
      </div>
    </header>
  );
}
