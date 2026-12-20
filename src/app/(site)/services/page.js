import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";
import { services } from "@/data/site";

export const metadata = {
  title: "Services",
  description:
    "Front-end builds, CMS work and migrations, Node.js back ends, and DevOps care for WordPress, Drupal and more.",
};

const steps = [
  { name: "Discover", text: "We talk through your goals, audience, timeline and budget." },
  { name: "Design", text: "Wireframes and designs you can react to before any code is written." },
  { name: "Build", text: "I build it, with check-ins and a preview link along the way." },
  { name: "Launch & Care", text: "Go live, then ongoing updates and maintenance if you want them." },
];

const faqs = [
  { q: "How much does a website cost?", a: "[PLACEHOLDER: your starting price or how you quote projects.]" },
  { q: "How long does a project take?", a: "[PLACEHOLDER: typical timeline, e.g. a small site in X weeks.]" },
  {
    q: "Can you work on a site someone else built?",
    a: "Yes. I regularly upgrade, fix and maintain sites I didn't build, including older Drupal and WordPress installs.",
  },
  { q: "Do you offer ongoing maintenance?", a: "[PLACEHOLDER: maintenance plan details and pricing.]" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="How I can help,"
        title="One developer,"
        accent="the whole stack."
        lede="From a brand-new site to a rescue mission on an old one, I can design it, build it, host it and keep it healthy."
      >
        {/* <Link className="btn btn--white" href="/contact">
          Start a project
        </Link> */}
        <Link className="btn btn--outline" href="/work">
          See my work
        </Link>
      </PageHero>

      <div className="container">
        <section className="section" style={{ paddingBottom: 24 }}>
          {services.map((s, i) => (
            <div key={s.name} className="service">
              <div>
                <p className="service__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="card-title">{s.longName || s.name}</h2>
                <p className="tags">{s.stack}</p>
                <p className="muted" style={{ fontSize: 16 }}>
                  {s.blurb}
                </p>
              </div>
              <ul className="sparkle-list" aria-label={`${s.longName || s.name} includes`}>
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="section" style={{ paddingBottom: 24 }}>
          <h2 className="section-title">How We&apos;ll Work Together</h2>
          <ol className="grid" style={{ "--min": "210px", listStyle: "none", padding: 0, margin: 0 }}>
            {steps.map((s, i) => (
              <li key={s.name} className="card">
                <p className="step-label">STEP {i + 1}</p>
                <h3 className="card-title">{s.name}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* <section className="section section--last faq">
          <h2 className="section-title">Questions</h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p className="muted">{f.a}</p>
            </details>
          ))}
        </section> */}

        {/* <CallToAction /> */}
      </div>
    </>
  );
}
