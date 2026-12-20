import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";
import { agencyBrands } from "@/data/site";
import WorkGrid from "./WorkGrid";

export const metadata = {
  title: "Work",
  description:
    "Sites Jenny Neal-Teekasingh designed and built, plus agency and enterprise work for brands like Mercedes-Benz USA, KFC and Wegmans.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="Things I've made,"
        title="Sites designed"
        accent="and built by hand."
        lede="Personal projects I designed and developed from the first wireframe to launch, plus nearly two decades of agency and enterprise work."
      />
      <div className="container">
        <section className="section section--first" style={{ paddingBottom: 24 }}>
          <WorkGrid />
        </section>

        <section className="section" style={{ padding: "48px 0 56px" }}>
          <h2 className="section-title">Agency &amp; Enterprise Work</h2>
          <p className="muted" style={{ margin: "0 0 24px", maxWidth: 720 }}>
            At Publicis Sapient, Razorfish and PLAN.NET I built components,
            features and apps as part of larger teams for brands including:
          </p>
          <ul className="grid" style={{ "--min": "200px", gap: 12, listStyle: "none", padding: 0, margin: 0 }}>
            {agencyBrands.map((b) => (
              <li key={b} className="brand-tile">
                {b}
              </li>
            ))}
          </ul>
        </section>

        {/* <CallToAction /> */}
      </div>
    </>
  );
}
