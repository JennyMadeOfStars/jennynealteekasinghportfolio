import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";
import certifications from "@/data/certifications";
import experience from "@/data/experience";
import { education, resumePdf, skillGroups } from "@/data/site";
import Job from "./Job";

export const metadata = {
  title: "Resume",
  description:
    "Experience, skills and certifications of Jenny Neal-Teekasingh, front-end engineer with CMS, Node.js and DevOps experience.",
};

export default function ResumePage() {
  return (
    <>
      <PageHero
        kicker="My story so far,"
        title="Nearly twenty years"
        accent="of building the web."
        lede="Front-end engineer turned full-stack and DevOps generalist. Agency-trained on enterprise brands, now freelancing and consulting."
      >
        {resumePdf && (
          <a className="btn btn--white" href={resumePdf}>
            Download PDF
          </a>
        )}
        {/* <Link className={resumePdf ? "btn btn--outline" : "btn btn--white"} href="/contact">
          Get in touch
        </Link> */}
      </PageHero>

      <div className="container">
        <section className="section section--first" style={{ paddingBottom: 24 }}>
          <h2 className="section-title">Experience</h2>
          {experience.map((job) => (
            <Job key={`${job.companyName}-${job.startingDate}`} job={job} />
          ))}
        </section>

        <section className="section">
          <h2 className="section-title">Skills</h2>
          <div className="grid" style={{ "--min": "300px" }}>
            {skillGroups.map((g) => (
              <div key={g.name} className="card">
                <h3 className="card-title" style={{ marginBottom: 14 }}>
                  {g.name}
                </h3>
                <ul className="chips">
                  {g.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section section--last split">
          <div>
            <h2 className="section-title">Certifications</h2>
            {certifications.map((c, i) => (
              <div key={c.certName} style={{ paddingBottom: i < certifications.length - 1 ? 18 : 0 }}>
                <h3 className="card-title">{c.certName}</h3>
                <p className="muted">
                  {c.issuer} · {c.date}
                </p>
              </div>
            ))}
          </div>
          <div>
            <h2 className="section-title">Education</h2>
            <h3 className="card-title">{education.school}</h3>
            <p className="muted">{education.detail}</p>
          </div>
        </section>

        {/* <CallToAction /> */}
      </div>
    </>
  );
}
