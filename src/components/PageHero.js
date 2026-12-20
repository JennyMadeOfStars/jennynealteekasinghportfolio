export default function PageHero({ kicker, title, accent, lede, children }) {
  return (
    <section className="hero">
      <div className="wide hero__inner">
        <p className="kicker">{kicker}</p>
        <h1>
          {title} <em>{accent}</em>
        </h1>
        {lede && <p className="hero__lede">{lede}</p>}
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}
