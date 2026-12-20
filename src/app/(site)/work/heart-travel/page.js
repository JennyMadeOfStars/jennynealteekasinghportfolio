import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Heart.Travel case study",
  description:
    "How Jenny Neal-Teekasingh designed and built Heart.Travel, a vacations and events site for singles with a custom Node.js admin.",
};

const facts = [
  { label: "Role", value: "Designer & full-stack developer" },
  { label: "Year", value: "[YEAR]" },
  { label: "Stack", value: "Node.js · ES6 · HTML5 · CSS3" },
  { label: "Site", value: <a href="https://heart.travel">heart.travel</a> },
];

const built = [
  "Wireframes, layout and visual design",
  "Site architecture and fully responsive front end",
  "Admin area for creating and updating events",
  "Session-based user authentication",
  "Blog and article publishing",
];

const gallery = [
  "[SCREENSHOT: VACATION DETAIL PAGE]",
  "[SCREENSHOT: ADMIN DASHBOARD]",
  "[SCREENSHOT: MOBILE VIEWS]",
  "[SCREENSHOT: BLOG]",
];

export default function HeartTravelPage() {
  return (
    <>
      <PageHero
        kicker="Case study,"
        title="Heart.Travel:"
        accent="vacations for singles."
        lede="A travel and events company that helps singles meet through group vacations and local speed dating. I handled everything from wireframes to the admin dashboard."
      >
        <a className="btn btn--white" href="https://heart.travel">
          Visit Heart.Travel
        </a>
        <Link className="btn btn--outline" href="/work">
          Back to all work
        </Link>
      </PageHero>

      <div className="container">
        <section className="section section--first" style={{ paddingBottom: 24 }}>
          <dl className="grid" style={{ "--min": "200px", gap: 12, margin: "0 0 40px" }}>
            {facts.map((f) => (
              <div key={f.label} className="card card--tight">
                <dt className="fact-label">{f.label}</dt>
                <dd className="fact-value">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="gradient-frame gradient-frame--wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/heartTravel.png" alt="Heart.travel homepage" />
          </div>
        </section>

        <section className="section split">
          <div>
            <h2 className="section-title">The Goal</h2>
            <p className="muted muted--lg">
              [PLACEHOLDER: what the business needed, who it serves, and what
              wasn&apos;t working before.]
            </p>
          </div>
          <div>
            <h2 className="section-title">What I Built</h2>
            <ul className="sparkle-list">
              {built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">A Closer Look</h2>
          <div className="grid" style={{ "--min": "300px" }}>
            {gallery.map((g) => (
              <div key={g} className="placeholder-box">
                {g}
              </div>
            ))}
          </div>
        </section>

        <section className="section section--last">
          <h2 className="section-title">The Result</h2>
          <p className="muted muted--lg" style={{ marginBottom: 32 }}>
            [PLACEHOLDER: outcomes, such as events booked, launch date, or what
            the owner can now do on their own.]
          </p>
          <nav className="pager" aria-label="Case studies">
            <Link href="/work">← All work</Link>
            <a href="https://loveoneyogi.com">Next: Love One Yogi →</a>
          </nav>
        </section>

        {/* <CallToAction /> */}
      </div>
    </>
  );
}
